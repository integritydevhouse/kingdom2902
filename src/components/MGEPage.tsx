import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Trophy,
  Crown,
  Shield,
  Calendar,
  Users,
  Star,
  Flame,
  Swords,
  Clock,
  ExternalLink,
  ListOrdered,
  X,
  Loader2,
  ClipboardPaste,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import ParticleField from './ParticleField';

const MGE_APPLY_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScjzgt-FCFfAP0vw5Lp5rt12v6ckISvEweTiuI35UaBzBE6Wg/viewform';

const DEFAULT_TOP15_USERNAME = 'kingdom2902';
const DEFAULT_TOP15_PASSWORD = 'hello1';

type Top15Row = { governor_name: string; governor_id: string; power: string };

type MGEType = 'cavalry' | 'infantry' | 'archers' | 'leadership';

const MGE_TYPE_OPTIONS: { value: MGEType; label: string }[] = [
  { value: 'cavalry', label: 'Cavalry' },
  { value: 'infantry', label: 'Infantry' },
  { value: 'archers', label: 'Archers' },
  { value: 'leadership', label: 'Leadership' },
];

const MGE_TYPE_LABEL: Record<MGEType, string> = {
  cavalry: 'Cavalry',
  infantry: 'Infantry',
  archers: 'Archers',
  leadership: 'Leadership',
};

const emptyTop15Rows = (): Top15Row[] =>
  Array.from({ length: 15 }, () => ({ governor_name: '', governor_id: '', power: '' }));

const isMgeType = (v: string | null | undefined): v is MGEType =>
  v === 'cavalry' || v === 'infantry' || v === 'archers' || v === 'leadership';

/** Parse one line: tab-separated (name, id, power…), comma-separated, or single name. */
function parsePastedLine(line: string): Top15Row {
  const raw = line.replace(/^\s*\d{1,2}[\).\:\-]\s+/, '').trim();
  if (!raw) return { governor_name: '', governor_id: '', power: '' };
  if (raw.includes('\t')) {
    const p = raw.split('\t').map((s) => s.trim());
    return {
      governor_name: p[0] || '',
      governor_id: p[1] || '',
      power: p.slice(2).join(' ').trim(),
    };
  }
  const comma = raw.split(',').map((s) => s.trim());
  if (comma.length >= 3) {
    return { governor_name: comma[0], governor_id: comma[1], power: comma.slice(2).join(', ').trim() };
  }
  if (comma.length === 2) {
    return { governor_name: comma[0], governor_id: comma[1], power: '' };
  }
  return { governor_name: raw, governor_id: '', power: '' };
}

function parsePastedList(text: string): Top15Row[] {
  const rows = emptyTop15Rows();
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  for (let i = 0; i < 15 && i < lines.length; i++) {
    rows[i] = parsePastedLine(lines[i]);
  }
  return rows;
}

interface MGEEvent {
  id: string;
  title: string;
  commander_name: string;
  start_date: string;
  status: 'upcoming' | 'active' | 'completed';
  created_at: string;
  mge_type?: string | null;
}

interface MGEPlayer {
  id: string;
  mge_event_id: string;
  governor_name: string;
  governor_id: string;
  power: string;
  position: number;
  status: 'approved' | 'pending';
}

const statusConfig: Record<string, { label: string; color: string; bg: string; border: string; dot: string }> = {
  upcoming: { label: 'Upcoming', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30', dot: 'bg-blue-400' },
  active: { label: 'Active', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', dot: 'bg-emerald-400 animate-pulse' },
  completed: { label: 'Completed', color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/30', dot: 'bg-slate-400' },
};

const MGEPage: React.FC = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<MGEEvent[]>([]);
  const [players, setPlayers] = useState<MGEPlayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeEvent, setActiveEvent] = useState<MGEEvent | null>(null);
  const [showTop15Modal, setShowTop15Modal] = useState(false);
  const [top15Username, setTop15Username] = useState(DEFAULT_TOP15_USERNAME);
  const [top15Password, setTop15Password] = useState(DEFAULT_TOP15_PASSWORD);
  const [top15Rows, setTop15Rows] = useState<Top15Row[]>(emptyTop15Rows);
  const [top15Saving, setTop15Saving] = useState(false);
  const [top15Error, setTop15Error] = useState<string | null>(null);
  const [top15EventId, setTop15EventId] = useState<string | null>(null);
  const [top15MgeType, setTop15MgeType] = useState<MGEType>('cavalry');
  const [top15PasteText, setTop15PasteText] = useState('');

  const buildTop15RowsForEvent = useCallback((eventId: string | null, playerList: MGEPlayer[]) => {
    const base = emptyTop15Rows();
    if (!eventId) return base;
    const forEvent = playerList
      .filter((p) => p.mge_event_id === eventId && p.status === 'approved')
      .sort((a, b) => a.position - b.position);
    forEvent.slice(0, 15).forEach((p, i) => {
      base[i] = {
        governor_name: p.governor_name,
        governor_id: p.governor_id || '',
        power: p.power || '',
      };
    });
    return base;
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const [eventsRes, playersRes] = await Promise.all([
        supabase.from('mge_events').select('*').order('created_at', { ascending: false }),
        supabase.from('mge_players').select('*').order('position', { ascending: true }),
      ]);

      const evts = (eventsRes.data || []) as MGEEvent[];
      const pl = (playersRes.data || []) as MGEPlayer[];
      setEvents(evts);
      setPlayers(pl);

      const current = evts.find((e) => e.status === 'active') || evts.find((e) => e.status === 'upcoming') || evts[0];
      setActiveEvent(current || null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openTop15Modal = () => {
    setTop15Error(null);
    setTop15PasteText('');
    setTop15Username(DEFAULT_TOP15_USERNAME);
    setTop15Password(DEFAULT_TOP15_PASSWORD);
    const eventId = activeEvent?.id ?? events[0]?.id ?? null;
    setTop15EventId(eventId);
    const ev = events.find((e) => e.id === eventId);
    setTop15MgeType(isMgeType(ev?.mge_type) ? ev.mge_type : 'cavalry');
    setTop15Rows(buildTop15RowsForEvent(eventId, players));
    setShowTop15Modal(true);
  };

  const applyPasteToRows = () => {
    setTop15Rows(parsePastedList(top15PasteText));
    setTop15Error(null);
  };

  const submitTop15 = async () => {
    if (!top15EventId) {
      setTop15Error('Select or create an MGE event first (Admin → MGE Events).');
      return;
    }
    setTop15Error(null);
    setTop15Saving(true);
    try {
      const { error } = await supabase.rpc('submit_mge_top15', {
        p_username: top15Username.trim(),
        p_password: top15Password,
        p_event_id: top15EventId,
        p_mge_type: top15MgeType,
        p_players: top15Rows.map((r) => ({
          governor_name: r.governor_name.trim(),
          governor_id: r.governor_id.trim(),
          power: r.power.trim(),
        })),
      });
      if (error) {
        const msg = error.message || '';
        if (msg.includes('invalid_credentials') || msg.includes('28000')) {
          setTop15Error('Invalid username or password.');
        } else if (msg.includes('invalid_mge_type')) {
          setTop15Error('Select a valid MGE type (Cavalry, Infantry, Archers, Leadership).');
        } else if (msg.includes('need_15') || msg.includes('empty_governor')) {
          setTop15Error('Fill all 15 governor names before saving.');
        } else {
          setTop15Error(msg || 'Could not save. If this is a new setup, run the latest Supabase migration (submit_mge_top15).');
        }
        return;
      }
      setShowTop15Modal(false);
      setLoading(true);
      await fetchData();
    } finally {
      setTop15Saving(false);
    }
  };

  const currentPlayers = activeEvent
    ? players.filter((p) => p.mge_event_id === activeEvent.id && p.status === 'approved')
    : [];

  const getRankStyle = (pos: number) => {
    if (pos === 1) return { badge: 'from-cyan-400 to-violet-500', text: 'text-cyan-300', ring: 'ring-cyan-400/45', icon: Crown };
    if (pos === 2) return { badge: 'from-slate-300 to-slate-400', text: 'text-slate-300', ring: 'ring-slate-400/40', icon: Shield };
    if (pos === 3) return { badge: 'from-violet-600 to-fuchsia-600', text: 'text-violet-400', ring: 'ring-violet-500/40', icon: Award };
    return { badge: 'from-nex-600 to-nex-700', text: 'text-slate-400', ring: 'ring-slate-600/30', icon: Star };
  };

  return (
    <div className="min-h-screen bg-void text-white relative overflow-x-hidden">
      <div className="absolute inset-0 rok-mge-arena pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <ParticleField count={26} color="gold" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-transparent to-void/90" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(100%,720px)] h-32 clip-banner bg-gradient-to-b from-amber-500/10 to-transparent opacity-60" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/6 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-violet-500/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24">
        <div className="pt-6 mb-8">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-all group text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Page Header */}
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/25 rounded-full text-amber-200/90 text-xs font-semibold tracking-widest uppercase mb-5">
            <Award className="w-3 h-3" />
            Rise of Kingdoms · MGE
          </div>
          <h1 className="text-4xl sm:text-6xl font-black leading-none mb-4 tracking-tight">
            <span className="text-white">Mightiest</span>{' '}
            <span className="text-gradient-gold">Governor arena</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Commander rotations, scoring windows, and council-approved top 15 lists—everything a competitive RoK governor needs before burning speedups.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a
              href={MGE_APPLY_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 text-white border border-emerald-400/40 hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-900/30"
            >
              Apply
              <ExternalLink className="w-4 h-4 opacity-90" />
            </a>
            <button
              type="button"
              onClick={openTop15Modal}
              disabled={loading}
              title={events.length === 0 && !loading ? 'Add an MGE event in Admin first' : undefined}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-600 to-orange-600 text-white border border-amber-400/40 hover:from-amber-500 hover:to-orange-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-amber-900/25"
            >
              <ListOrdered className="w-4 h-4" />
              Top15 List
            </button>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="glass-card rounded-lg p-8 border border-cyan-500/15 animate-pulse">
                <div className="h-6 bg-nex-700/50 rounded w-1/3 mb-4" />
                <div className="h-4 bg-nex-700/40 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Active / Current Event */}
            {activeEvent && (
              <div className="mb-12">
                <div className="glass-card rounded-xl p-6 sm:p-8 border-2 border-cyan-500/30 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/8 to-transparent pointer-events-none" />

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 relative">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Flame className="h-6 w-6 text-orange-400 animate-torch-flicker" />
                        <h2 className="text-2xl font-bold text-white">{activeEvent.title}</h2>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                        {isMgeType(activeEvent.mge_type) && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-amber-200/95 text-xs font-bold uppercase tracking-wide">
                            {MGE_TYPE_LABEL[activeEvent.mge_type]}
                          </span>
                        )}
                        {activeEvent.commander_name && (
                          <span className="flex items-center gap-1.5">
                            <Swords className="h-4 w-4 text-cyan-400" />
                            {activeEvent.commander_name}
                          </span>
                        )}
                        {activeEvent.start_date && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4 text-cyan-400" />
                            {new Date(activeEvent.start_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </span>
                        )}
                      </div>
                    </div>
                    <StatusBadge status={activeEvent.status} />
                  </div>

                  {/* Approved Players Grid */}
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="h-5 w-5 text-cyan-400" />
                      <h3 className="text-lg font-bold text-cyan-300">Approved Top 15</h3>
                      <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/30 to-transparent" />
                    </div>

                    {currentPlayers.length === 0 ? (
                      <div className="text-center py-10 bg-nex-800/30 rounded-lg border border-cyan-500/10">
                        <Trophy className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-500 text-sm">No players approved yet for this event.</p>
                        <p className="text-slate-600 text-xs mt-1">Check back soon — the council is reviewing applications.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {currentPlayers.map((player) => {
                          const rank = getRankStyle(player.position);
                          const RankIcon = rank.icon;
                          return (
                            <div
                              key={player.id}
                              className={`glass-card rounded-lg p-4 border border-nex-700/40 hover:border-cyan-400/35 transition-all hover:scale-[1.02] group relative overflow-hidden`}
                            >
                              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-white/[0.02] to-transparent" />
                              <div className="flex items-center gap-3 relative">
                                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${rank.badge} flex items-center justify-center text-white font-black text-sm shadow-lg ring-2 ${rank.ring}`}>
                                  {player.position <= 3 ? (
                                    <RankIcon className="h-5 w-5" />
                                  ) : (
                                    <span>{player.position}</span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-bold text-white text-sm truncate">{player.governor_name}</p>
                                  <div className="flex items-center gap-2 text-xs text-slate-500">
                                    {player.governor_id && <span>ID: {player.governor_id}</span>}
                                    {player.power && (
                                      <>
                                        <span className="text-slate-700">|</span>
                                        <span>{player.power}</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                                {player.position <= 3 && (
                                  <div className={`text-xs font-bold ${rank.text} uppercase tracking-wider`}>
                                    #{player.position}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Event History */}
            {events.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400/50" />
                  <Clock className="h-5 w-5 text-cyan-400" />
                  <h2 className="text-xl font-bold text-white">Event History</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/30 to-transparent" />
                </div>

                <div className="space-y-3">
                  {events.map((event) => {
                    const eventPlayers = players.filter((p) => p.mge_event_id === event.id && p.status === 'approved');
                    const isActive = activeEvent?.id === event.id;

                    return (
                      <div
                        key={event.id}
                        className={`glass-card rounded-lg p-4 sm:p-5 border transition-all hover:scale-[1.01] ${
                          isActive ? 'border-cyan-500/40 bg-gradient-to-r from-cyan-500/8 to-transparent' : 'border-nex-700/30 hover:border-cyan-400/25'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <Award className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-600'}`} />
                            <div>
                              <h4 className="font-bold text-white text-sm">{event.title}</h4>
                              <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                                {event.commander_name && <span>{event.commander_name}</span>}
                                {isMgeType(event.mge_type) && (
                                  <span className="text-amber-400/90 font-semibold">{MGE_TYPE_LABEL[event.mge_type]}</span>
                                )}
                                {event.start_date && (
                                  <span>
                                    {new Date(event.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                  </span>
                                )}
                                <span>{eventPlayers.length} players</span>
                              </div>
                            </div>
                          </div>
                          <StatusBadge status={event.status} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {events.length === 0 && (
              <div className="text-center py-16">
                <Award className="h-12 w-12 text-slate-700 mx-auto mb-4" />
                <p className="text-slate-500">No MGE events have been posted yet.</p>
              </div>
            )}
          </>
        )}
      </div>

      {showTop15Modal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => !top15Saving && setShowTop15Modal(false)}
          role="presentation"
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-500/35 bg-nex-950/95 p-5 sm:p-6 shadow-2xl shadow-amber-950/40"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="top15-modal-title"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 id="top15-modal-title" className="text-lg font-bold text-white flex items-center gap-2">
                <ListOrdered className="w-5 h-5 text-amber-400" />
                Top 15 list editor
              </h2>
              <button
                type="button"
                disabled={top15Saving}
                onClick={() => setShowTop15Modal(false)}
                className="p-2 rounded-lg hover:bg-white/10 text-slate-400 transition-colors disabled:opacity-40"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-slate-500 text-xs mb-4 leading-relaxed">
              Sign in, choose MGE type, paste or edit 15 governors, then save — list and type are stored on the event in Supabase.
            </p>
            {events.length === 0 ? (
              <p className="text-amber-300/90 text-sm mb-4">
                No MGE events in Supabase yet. Add one under <span className="text-white font-semibold">Admin → MGE Events</span>, then open this again.
              </p>
            ) : (
              <>
                <label className="block text-xs text-slate-500 font-medium mb-3">
                  MGE event for this list
                  <select
                    value={top15EventId ?? ''}
                    onChange={(e) => {
                      const id = e.target.value || null;
                      setTop15EventId(id);
                      const ev = events.find((x) => x.id === id);
                      setTop15MgeType(isMgeType(ev?.mge_type) ? ev!.mge_type : 'cavalry');
                      setTop15Rows(buildTop15RowsForEvent(id, players));
                    }}
                    className="mt-1 w-full rounded-lg bg-nex-900/80 border border-nex-600/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500/50"
                  >
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.title}
                        {ev.commander_name ? ` · ${ev.commander_name}` : ''}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-xs text-slate-500 font-medium mb-4">
                  MGE type
                  <select
                    value={top15MgeType}
                    onChange={(e) => setTop15MgeType(e.target.value as MGEType)}
                    className="mt-1 w-full rounded-lg bg-nex-900/80 border border-nex-600/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500/50"
                  >
                    {MGE_TYPE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <label className="block text-xs text-slate-500 font-medium">
                Username
                <input
                  value={top15Username}
                  onChange={(e) => setTop15Username(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-nex-900/80 border border-nex-600/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500/50"
                  autoComplete="username"
                />
              </label>
              <label className="block text-xs text-slate-500 font-medium">
                Password
                <input
                  type="password"
                  value={top15Password}
                  onChange={(e) => setTop15Password(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-nex-900/80 border border-nex-600/60 px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500/50"
                  autoComplete="current-password"
                />
              </label>
            </div>
            <div className="mb-4 rounded-xl border border-amber-500/20 bg-nex-900/40 p-3">
              <div className="flex items-center gap-2 text-amber-200/90 text-xs font-bold uppercase tracking-wide mb-2">
                <ClipboardPaste className="w-3.5 h-3.5" />
                Paste list
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed mb-2">
                One governor per line. Optional: tab-separated <span className="text-slate-400">name · ID · power</span>, or{' '}
                <span className="text-slate-400">name, ID, power</span>. Lines like <span className="text-slate-400">1. Name</span> are fine. Up to 15 lines fill the grid.
              </p>
              <textarea
                value={top15PasteText}
                onChange={(e) => setTop15PasteText(e.target.value)}
                placeholder={'GovernorOne\nGovernorTwo\n…'}
                rows={5}
                className="w-full rounded-lg bg-nex-950/80 border border-nex-600/60 px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500/45 font-mono"
              />
              <button
                type="button"
                onClick={applyPasteToRows}
                disabled={!top15PasteText.trim()}
                className="mt-2 w-full sm:w-auto px-4 py-2 rounded-lg text-xs font-bold bg-amber-500/20 border border-amber-500/40 text-amber-200 hover:bg-amber-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Apply paste to grid
              </button>
            </div>
            <div className="space-y-2 mb-4 max-h-[40vh] overflow-y-auto pr-1">
              {top15Rows.map((row, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <span className="w-6 text-xs font-bold text-amber-500/80 tabular-nums shrink-0">{idx + 1}</span>
                  <input
                    placeholder="Governor name"
                    value={row.governor_name}
                    onChange={(e) => {
                      const next = [...top15Rows];
                      next[idx] = { ...next[idx], governor_name: e.target.value };
                      setTop15Rows(next);
                    }}
                    className="flex-1 min-w-0 rounded-lg bg-nex-900/80 border border-nex-600/60 px-2 py-1.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500/45"
                  />
                  <input
                    placeholder="ID"
                    value={row.governor_id}
                    onChange={(e) => {
                      const next = [...top15Rows];
                      next[idx] = { ...next[idx], governor_id: e.target.value };
                      setTop15Rows(next);
                    }}
                    className="w-20 sm:w-24 rounded-lg bg-nex-900/80 border border-nex-600/60 px-2 py-1.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500/45"
                  />
                  <input
                    placeholder="Power"
                    value={row.power}
                    onChange={(e) => {
                      const next = [...top15Rows];
                      next[idx] = { ...next[idx], power: e.target.value };
                      setTop15Rows(next);
                    }}
                    className="w-20 sm:w-28 rounded-lg bg-nex-900/80 border border-nex-600/60 px-2 py-1.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500/45"
                  />
                </div>
              ))}
            </div>
            {top15Error && <p className="text-red-400 text-sm mb-3">{top15Error}</p>}
            <button
              type="button"
              disabled={top15Saving || !top15EventId}
              onClick={submitTop15}
              className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-600 to-orange-600 text-white border border-amber-400/35 hover:from-amber-500 hover:to-orange-500 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {top15Saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              Save to Supabase
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const cfg = statusConfig[status] || statusConfig.upcoming;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border ${cfg.bg} ${cfg.border} ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
};

export default MGEPage;
