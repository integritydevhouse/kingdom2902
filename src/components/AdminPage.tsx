import React, { useEffect, useState } from 'react';
import { Shield, Lock, ScrollText, Award, Users, Plus, Trash2, Save, X, ArrowLeft, Pin, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabaseAdmin } from '../lib/supabase';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin';

type Tab = 'announcements' | 'mge_events' | 'mge_players';

interface Announcement {
  id: string;
  title: string;
  content: string;
  category: string;
  pinned: boolean;
  created_at: string;
}

interface MGEEvent {
  id: string;
  title: string;
  commander_name: string;
  start_date: string;
  status: string;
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
  status: string;
}

const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem('admin_auth') === 'true');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState<Tab>('announcements');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('admin_auth', 'true');
      setAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen rok-war-console text-white flex items-center justify-center px-4">
        <div className="glass-card rounded-xl p-8 max-w-sm w-full border-2 border-cyan-500/25 relative overflow-hidden clip-corner">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
          <div className="text-center mb-6">
            <Lock className="h-10 w-10 text-cyan-400 mx-auto mb-3" />
            <h1 className="text-2xl font-bold tracking-tight">Council console</h1>
            <p className="text-slate-500 text-sm mt-1">Rise of Kingdoms · NOM backend access</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-slate-900/80 border border-cyan-500/25 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
              autoFocus
            />
            {error && <p className="text-red-400 text-xs">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-cyan-600 to-violet-700 text-white font-bold rounded-lg hover:from-cyan-500 hover:to-violet-600 transition-all border border-cyan-500/40"
            >
              Enter
            </button>
          </form>
          <button
            onClick={() => navigate('/')}
            className="mt-4 w-full text-center text-slate-500 hover:text-cyan-400 text-sm transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'announcements', label: 'Announcements', icon: ScrollText },
    { id: 'mge_events', label: 'MGE Events', icon: Award },
    { id: 'mge_players', label: 'MGE Players', icon: Users },
  ];

  return (
    <div className="min-h-screen rok-war-console text-white">
      <div className="border-b border-cyan-500/10 bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="text-slate-500 hover:text-cyan-400 transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <Shield className="h-5 w-5 text-cyan-400" />
            <h1 className="text-lg font-bold text-gradient-gold">War room · admin</h1>
          </div>
          <button
            onClick={() => { sessionStorage.removeItem('admin_auth'); setAuthenticated(false); }}
            className="text-stone-500 hover:text-red-400 text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6 border-b border-stone-800/40 pb-4">
          {tabs.map((t) => {
            const TabIcon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  tab === t.id
                    ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                    : 'text-stone-500 hover:text-white hover:bg-stone-800/50'
                }`}
              >
                <TabIcon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === 'announcements' && <AnnouncementsTab />}
        {tab === 'mge_events' && <MGEEventsTab />}
        {tab === 'mge_players' && <MGEPlayersTab />}
      </div>
    </div>
  );
};

/* ─── Announcements Tab ─── */
const AnnouncementsTab: React.FC = () => {
  const [items, setItems] = useState<Announcement[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: '', content: '', category: 'general', pinned: false });
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    const { data } = await supabaseAdmin.from('announcements').select('*').order('pinned', { ascending: false }).order('created_at', { ascending: false });
    if (data) setItems(data as Announcement[]);
    setLoading(false);
  };
  useEffect(() => { fetch(); }, []);

  const handleSave = async () => {
    if (!form.title.trim()) return;
    if (editId) {
      await supabaseAdmin.from('announcements').update(form).eq('id', editId);
    } else {
      await supabaseAdmin.from('announcements').insert(form);
    }
    setShowForm(false);
    setEditId(null);
    setForm({ title: '', content: '', category: 'general', pinned: false });
    fetch();
  };

  const handleEdit = (item: Announcement) => {
    setEditId(item.id);
    setForm({ title: item.title, content: item.content, category: item.category, pinned: item.pinned });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this announcement?')) return;
    await supabaseAdmin.from('announcements').delete().eq('id', id);
    fetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Announcements ({items.length})</h2>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm({ title: '', content: '', category: 'general', pinned: false }); }}
          className="flex items-center gap-2 px-4 py-2 bg-yellow-600/80 hover:bg-yellow-500 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" /> New
        </button>
      </div>

      {showForm && (
        <div className="glass-card rounded-lg p-5 border border-yellow-500/30 mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-yellow-400 text-sm">{editId ? 'Edit' : 'New'} Announcement</h3>
            <button onClick={() => setShowForm(false)} className="text-stone-500 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" className="w-full bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
          <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Content" rows={4} className="w-full bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500 resize-none" />
          <div className="flex flex-wrap gap-4">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500">
              <option value="general">General</option>
              <option value="rule_change">Rule Change</option>
              <option value="event">Event</option>
            </select>
            <label className="flex items-center gap-2 text-sm text-stone-300 cursor-pointer">
              <input type="checkbox" checked={form.pinned} onChange={(e) => setForm({ ...form, pinned: e.target.checked })} className="accent-yellow-500" />
              <Pin className="h-3.5 w-3.5" /> Pinned
            </label>
          </div>
          <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-yellow-600 to-amber-700 text-white font-bold text-sm rounded-lg hover:from-yellow-500 hover:to-amber-600 transition-all">
            <Save className="h-4 w-4" /> {editId ? 'Update' : 'Create'}
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-16 bg-stone-800/40 rounded-lg animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <p className="text-stone-600 text-sm">No announcements yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-stone-900/60 border border-stone-800/50 rounded-lg hover:border-yellow-500/20 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  {item.pinned && <Pin className="h-3 w-3 text-yellow-400 fill-yellow-400 flex-shrink-0" />}
                  <h4 className="font-bold text-white text-sm truncate">{item.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    item.category === 'rule_change' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
                    item.category === 'event' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                    'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  }`}>{item.category}</span>
                </div>
                <p className="text-stone-500 text-xs truncate">{item.content}</p>
              </div>
              <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                <button onClick={() => handleEdit(item)} className="p-1.5 hover:bg-yellow-500/10 rounded text-stone-500 hover:text-yellow-400 transition-colors"><Edit3 className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 hover:bg-red-500/10 rounded text-stone-500 hover:text-red-400 transition-colors"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ─── MGE Events Tab ─── */
const MGEEventsTab: React.FC = () => {
  const [items, setItems] = useState<MGEEvent[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    commander_name: '',
    start_date: '',
    status: 'upcoming',
    mge_type: '' as '' | 'cavalry' | 'infantry' | 'archers' | 'leadership',
  });
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    const { data } = await supabaseAdmin.from('mge_events').select('*').order('created_at', { ascending: false });
    if (data) setItems(data as MGEEvent[]);
    setLoading(false);
  };
  useEffect(() => { fetch(); }, []);

  const handleSave = async () => {
    if (!form.title.trim()) return;
    if (editId) {
      await supabaseAdmin
        .from('mge_events')
        .update({
          title: form.title,
          commander_name: form.commander_name,
          start_date: form.start_date || null,
          status: form.status,
          mge_type: form.mge_type || null,
        })
        .eq('id', editId);
    } else {
      await supabaseAdmin.from('mge_events').insert({
        title: form.title,
        commander_name: form.commander_name,
        start_date: form.start_date || null,
        status: form.status,
        mge_type: form.mge_type || null,
      });
    }
    setShowForm(false);
    setEditId(null);
    setForm({ title: '', commander_name: '', start_date: '', status: 'upcoming', mge_type: '' });
    fetch();
  };

  const handleEdit = (item: MGEEvent) => {
    setEditId(item.id);
    setForm({
      title: item.title,
      commander_name: item.commander_name,
      start_date: item.start_date || '',
      status: item.status,
      mge_type: (item.mge_type as typeof form.mge_type) || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this event and all its players?')) return;
    await supabaseAdmin.from('mge_events').delete().eq('id', id);
    fetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">MGE Events ({items.length})</h2>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm({ title: '', commander_name: '', start_date: '', status: 'upcoming', mge_type: '' }); }}
          className="flex items-center gap-2 px-4 py-2 bg-yellow-600/80 hover:bg-yellow-500 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" /> New Event
        </button>
      </div>

      {showForm && (
        <div className="glass-card rounded-lg p-5 border border-yellow-500/30 mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-yellow-400 text-sm">{editId ? 'Edit' : 'New'} MGE Event</h3>
            <button onClick={() => setShowForm(false)} className="text-stone-500 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Event Title (e.g. MGE Season 12)" className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
            <input value={form.commander_name} onChange={(e) => setForm({ ...form, commander_name: e.target.value })} placeholder="Commander Name" className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
            <input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500">
              <option value="upcoming">Upcoming</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={form.mge_type}
              onChange={(e) => setForm({ ...form, mge_type: e.target.value as typeof form.mge_type })}
              className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500"
            >
              <option value="">MGE type (optional)</option>
              <option value="cavalry">Cavalry</option>
              <option value="infantry">Infantry</option>
              <option value="archers">Archers</option>
              <option value="leadership">Leadership</option>
            </select>
          </div>
          <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-yellow-600 to-amber-700 text-white font-bold text-sm rounded-lg hover:from-yellow-500 hover:to-amber-600 transition-all">
            <Save className="h-4 w-4" /> {editId ? 'Update' : 'Create'}
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">{[1,2].map(i => <div key={i} className="h-16 bg-stone-800/40 rounded-lg animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <p className="text-stone-600 text-sm">No MGE events yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-stone-900/60 border border-stone-800/50 rounded-lg hover:border-yellow-500/20 transition-colors">
              <div>
                <h4 className="font-bold text-white text-sm">{item.title}</h4>
                <div className="flex items-center gap-3 text-xs text-stone-500 mt-0.5">
                  {item.commander_name && <span>{item.commander_name}</span>}
                  {item.start_date && <span>{item.start_date}</span>}
                  {item.mge_type && <span className="text-amber-400 font-semibold capitalize">{item.mge_type}</span>}
                  <span
                    className={`font-bold uppercase ${
                      item.status === 'active' ? 'text-emerald-400' : item.status === 'upcoming' ? 'text-blue-400' : 'text-stone-400'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => handleEdit(item)} className="p-1.5 hover:bg-yellow-500/10 rounded text-stone-500 hover:text-yellow-400 transition-colors"><Edit3 className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 hover:bg-red-500/10 rounded text-stone-500 hover:text-red-400 transition-colors"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ─── MGE Players Tab ─── */
const MGEPlayersTab: React.FC = () => {
  const [events, setEvents] = useState<MGEEvent[]>([]);
  const [players, setPlayers] = useState<MGEPlayer[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ governor_name: '', governor_id: '', power: '', position: 1, status: 'approved' });
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    const [evRes, plRes] = await Promise.all([
      supabaseAdmin.from('mge_events').select('*').order('created_at', { ascending: false }),
      supabaseAdmin.from('mge_players').select('*').order('position', { ascending: true }),
    ]);
    const evts = (evRes.data || []) as MGEEvent[];
    setEvents(evts);
    setPlayers((plRes.data || []) as MGEPlayer[]);
    if (evts.length > 0 && !selectedEvent) setSelectedEvent(evts[0].id);
    setLoading(false);
  };
  useEffect(() => { fetchAll(); }, []);

  const filteredPlayers = players.filter((p) => p.mge_event_id === selectedEvent);

  const handleSave = async () => {
    if (!form.governor_name.trim() || !selectedEvent) return;
    const payload = { ...form, mge_event_id: selectedEvent };
    if (editId) {
      await supabaseAdmin.from('mge_players').update(payload).eq('id', editId);
    } else {
      await supabaseAdmin.from('mge_players').insert(payload);
    }
    setShowForm(false);
    setEditId(null);
    setForm({ governor_name: '', governor_id: '', power: '', position: 1, status: 'approved' });
    fetchAll();
  };

  const handleEdit = (item: MGEPlayer) => {
    setEditId(item.id);
    setForm({ governor_name: item.governor_name, governor_id: item.governor_id, power: item.power, position: item.position, status: item.status });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this player?')) return;
    await supabaseAdmin.from('mge_players').delete().eq('id', id);
    fetchAll();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-white">MGE Players</h2>
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-3 py-1.5 text-white text-sm focus:outline-none focus:border-yellow-500"
          >
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>{ev.title} ({ev.status})</option>
            ))}
          </select>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm({ governor_name: '', governor_id: '', power: '', position: filteredPlayers.length + 1, status: 'approved' }); }}
          disabled={!selectedEvent}
          className="flex items-center gap-2 px-4 py-2 bg-yellow-600/80 hover:bg-yellow-500 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50"
        >
          <Plus className="h-4 w-4" /> Add Player
        </button>
      </div>

      {showForm && (
        <div className="glass-card rounded-lg p-5 border border-yellow-500/30 mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-yellow-400 text-sm">{editId ? 'Edit' : 'Add'} Player</h3>
            <button onClick={() => setShowForm(false)} className="text-stone-500 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input value={form.governor_name} onChange={(e) => setForm({ ...form, governor_name: e.target.value })} placeholder="Governor Name" className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
            <input value={form.governor_id} onChange={(e) => setForm({ ...form, governor_id: e.target.value })} placeholder="Governor ID" className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
            <input value={form.power} onChange={(e) => setForm({ ...form, power: e.target.value })} placeholder="Power (e.g. 85M)" className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
            <input type="number" min={1} max={15} value={form.position} onChange={(e) => setForm({ ...form, position: parseInt(e.target.value) || 1 })} placeholder="Position (1-15)" className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500" />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="bg-stone-800/60 border border-stone-600/50 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-yellow-500">
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-yellow-600 to-amber-700 text-white font-bold text-sm rounded-lg hover:from-yellow-500 hover:to-amber-600 transition-all">
            <Save className="h-4 w-4" /> {editId ? 'Update' : 'Add'}
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">{[1,2].map(i => <div key={i} className="h-14 bg-stone-800/40 rounded-lg animate-pulse" />)}</div>
      ) : filteredPlayers.length === 0 ? (
        <p className="text-stone-600 text-sm">{events.length === 0 ? 'Create an MGE event first.' : 'No players added to this event yet.'}</p>
      ) : (
        <div className="space-y-2">
          {filteredPlayers.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-stone-900/60 border border-stone-800/50 rounded-lg hover:border-yellow-500/20 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black ${
                  item.position <= 3 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-stone-700/50 text-stone-400'
                }`}>
                  {item.position}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{item.governor_name}</h4>
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    {item.governor_id && <span>ID: {item.governor_id}</span>}
                    {item.power && <span>• {item.power}</span>}
                    <span className={`font-bold uppercase ${item.status === 'approved' ? 'text-emerald-400' : 'text-amber-400'}`}>{item.status}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => handleEdit(item)} className="p-1.5 hover:bg-yellow-500/10 rounded text-stone-500 hover:text-yellow-400 transition-colors"><Edit3 className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 hover:bg-red-500/10 rounded text-stone-500 hover:text-red-400 transition-colors"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPage;
