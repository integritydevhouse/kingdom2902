import React, { useEffect, useMemo, useState } from 'react';
import { ScrollText, Pin, AlertTriangle, Calendar, Megaphone, ChevronRight, Radio } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'rule_change' | 'event' | 'general';
  pinned: boolean;
  created_at: string;
}

const categoryConfig: Record<string, { label: string; color: string; dot: string; icon: React.ElementType }> = {
  rule_change: { label: 'Rule Change', color: 'text-red-300', dot: 'bg-red-400', icon: AlertTriangle },
  event: { label: 'Event', color: 'text-emerald-300', dot: 'bg-emerald-400', icon: Calendar },
  general: { label: 'Announcement', color: 'text-cyan-300', dot: 'bg-cyan-400', icon: Megaphone },
};

const AnnouncementsSection: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      const { data } = await supabase
        .from('announcements')
        .select('*')
        .order('pinned', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(6);
      if (data) setAnnouncements(data as Announcement[]);
      setLoading(false);
    };
    fetchAnnouncements();
  }, []);

  const counters = useMemo(() => {
    const total = announcements.length;
    const pinned = announcements.filter((a) => a.pinned).length;
    const events = announcements.filter((a) => a.category === 'event').length;
    return { total, pinned, events };
  }, [announcements]);

  if (loading) {
    return (
      <section id="announcements" className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 neo-grid-lines opacity-30" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="neo-card rounded-2xl p-6 animate-pulse">
                <div className="h-3 bg-nex-800/60 rounded w-1/4 mb-4" />
                <div className="h-5 bg-nex-800/50 rounded w-3/4 mb-3" />
                <div className="h-3 bg-nex-800/40 rounded w-full mb-2" />
                <div className="h-3 bg-nex-800/40 rounded w-5/6" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (announcements.length === 0) return null;

  return (
    <section id="announcements" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 neo-grid-lines opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end gap-5 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-200 text-[10px] font-bold uppercase tracking-[0.22em] mb-3">
              <Radio className="h-3 w-3" />
              Council feed
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Community & updates</h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              A fast information stream for players: rules, event windows, operational updates, and council decisions.
            </p>
          </div>
          <div className="lg:ml-auto flex flex-wrap gap-2">
            <StatPill label="Total" value={counters.total} />
            <StatPill label="Pinned" value={counters.pinned} accent="cyan" />
            <StatPill label="Events" value={counters.events} accent="emerald" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {announcements.map((ann) => {
            const cat = categoryConfig[ann.category] || categoryConfig.general;
            const CatIcon = cat.icon;
            const date = new Date(ann.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            return (
              <article
                key={ann.id}
                className={`neo-card rounded-2xl p-5 transition-all hover:-translate-y-1 ${ann.pinned ? 'xl:col-span-2 border-cyan-400/25' : ''}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${cat.color}`}>{cat.label}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-[10px]">
                    {ann.pinned && <Pin className="h-3 w-3 text-cyan-300 fill-cyan-300" />}
                    <span>{date}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl border border-slate-700/60 bg-black/20 flex items-center justify-center mt-0.5">
                    <CatIcon className="h-4 w-4 text-slate-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-white font-bold text-base leading-snug mb-1.5">{ann.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{ann.content}</p>
                    <div className="mt-3 inline-flex items-center gap-1 text-cyan-300/70 text-[11px] font-semibold">
                      Open update <ChevronRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const StatPill: React.FC<{ label: string; value: number; accent?: 'cyan' | 'emerald' }> = ({ label, value, accent = 'cyan' }) => {
  const color = accent === 'emerald' ? 'border-emerald-500/25 text-emerald-200 bg-emerald-500/10' : 'border-cyan-500/25 text-cyan-200 bg-cyan-500/10';
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs ${color}`}>
      <span className="font-bold">{label}</span>
      <span className="text-white font-black">{value}</span>
    </div>
  );
};

export default AnnouncementsSection;
