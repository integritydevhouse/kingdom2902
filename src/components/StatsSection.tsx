import React from 'react';
import { KINGDOM_STATS } from '../constants';
import { Trophy, Swords, Crown, Star, Database, ExternalLink, Skull, Flame, Crosshair } from 'lucide-react';
import KvKPerformanceChart from './KvKPerformanceChart';

const StatsSection: React.FC = () => {
  const stats = [
    { title: 'Kingdom Power', value: '18.7B', icon: Crown, trend: '+2.5B', color: '#22d3ee' },
    { title: 'Kill Points', value: '1.2T', icon: Swords, trend: '+97.6B', color: '#ef4444' },
    { title: 'Dead Troops', value: '5.5B', icon: Skull, trend: 'Total', color: '#f97316' },
    { title: 'Achievements', value: '2 Stars', icon: Star, trend: 'Consecutive', color: '#a78bfa' },
    { title: 'KvK Victories', value: '8 Wins', icon: Trophy, trend: 'Total', color: '#10b981' },
  ];

  return (
    <section id="stats" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-void" />
      <div className="absolute inset-0 rok-tactical-stripes opacity-80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06),transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/25 to-transparent" />
      <div className="absolute top-8 bottom-8 left-3 w-px bg-gradient-to-b from-transparent via-red-500/15 to-transparent hidden md:block" />
      <div className="absolute top-8 bottom-8 right-3 w-px bg-gradient-to-b from-transparent via-red-500/15 to-transparent hidden md:block" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Section Header — tactical ledger */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10 clip-corner border border-red-500/15 bg-nex-950/40 px-4 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/25">
              <Crosshair className="h-4 w-4 text-red-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">KvK battle ledger</h2>
              <p className="text-slate-600 text-[10px] uppercase tracking-widest">
                RoK kingdom metrics · {KINGDOM_STATS.lastUpdated}
              </p>
            </div>
          </div>
          <div className="h-px sm:h-auto sm:w-px sm:self-stretch bg-gradient-to-r sm:bg-gradient-to-b from-red-500/25 to-transparent sm:mx-2" />
          <div className="flex flex-wrap items-center gap-3 flex-1 justify-between">
            <p className="text-slate-500 text-xs max-w-md leading-relaxed hidden lg:block">
              Kill points, deads, and power snapshots from our Rise of Kingdoms campaign—aligned with how alliances read the map between KvK seasons.
            </p>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 rounded-full border border-red-500/25 shrink-0">
              <Swords className="h-3 w-3 text-red-400" />
              <span className="text-red-400 text-[10px] font-bold uppercase tracking-wider">War window active</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-10">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="group relative rounded-xl p-4 bg-nex-900/45 border border-cyan-500/10 hover:border-cyan-400/30 transition-all hover:-translate-y-0.5">
                <div className="absolute top-0 left-3 right-3 h-px bg-gradient-to-r from-transparent to-transparent" style={{ backgroundImage: `linear-gradient(to right, transparent, ${stat.color}20, transparent)` }} />
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `radial-gradient(circle at 50% 100%, ${stat.color}08, transparent 60%)` }} />

                <div className="flex items-center justify-between mb-2 relative">
                  <Icon className="h-4 w-4" style={{ color: stat.color }} />
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: stat.color, backgroundColor: `${stat.color}15` }}>
                    {stat.trend}
                  </span>
                </div>

                <div className="text-2xl font-black text-white mb-0.5 relative">{stat.value}</div>
                <div className="text-[9px] text-slate-500 uppercase tracking-wider">{stat.title}</div>
              </div>
            );
          })}
        </div>

        {/* External Stats Link */}
        <div className="flex justify-center mb-10">
          <a href="https://beta.prokingdoms.com/overview/stats/125041" target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2 bg-nex-900/60 border border-cyan-500/15 rounded-lg text-slate-400 text-xs font-medium hover:text-cyan-300 hover:border-cyan-400/40 transition-all">
            <Database className="h-3.5 w-3.5" />
            Open ProKingdoms (third-party RoK stats)
            <ExternalLink className="h-3 w-3 opacity-50 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        {/* KvK Chart */}
        <KvKPerformanceChart />

        {/* Kingdom Badge */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-cyan-500/15 bg-nex-900/45 backdrop-blur-sm">
            <Flame className="h-3.5 w-3.5 text-fuchsia-400/55" />
            <Crown className="h-4 w-4 text-cyan-300/90" />
            <span className="text-white font-bold text-xs">
              Kingdom <span className="text-gradient-gold">#{KINGDOM_STATS.kingdomNumber}</span>
            </span>
            <Crown className="h-4 w-4 text-cyan-300/90" />
            <Flame className="h-3.5 w-3.5 text-fuchsia-400/55" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
