import React from 'react';
import { Swords, Shield, TrendingUp, Flame } from 'lucide-react';

const KvKPerformanceChart: React.FC = () => {
  const kingdomData = [
    { name: 'Kingdom 2293', value: 159633392220, percentage: 22.31, rank: 1 },
    { name: 'Kingdom 2902', value: 154828485282, percentage: 21.64, rank: 2, highlight: true },
    { name: 'Kingdom 2638', value: 118213014491, percentage: 16.52, rank: 3 },
    { name: 'Kingdom 2650', value: 89674492536, percentage: 12.53, rank: 4 },
    { name: 'Kingdom 1786', value: 82256901341, percentage: 11.49, rank: 5 },
    { name: 'Kingdom 1368', value: 42250645781, percentage: 5.9, rank: 6 },
    { name: 'Kingdom 2997', value: 16484302372, percentage: 2.3, rank: 7 },
    { name: 'Kingdom 3212', value: 12738975228, percentage: 1.78, rank: 8 },
    { name: 'Kingdom 1421', value: 11603566647, percentage: 1.62, rank: 9 },
    { name: 'Kingdom 3548', value: 11476747444, percentage: 1.6, rank: 10 },
    { name: 'Kingdom 1950', value: 9984790382, percentage: 1.39, rank: 11 },
    { name: 'Kingdom 2362', value: 6295999357, percentage: 0.88, rank: 12 }
  ];

  const militaryData = [
    { name: 'Fire', value: 176117694592, percentage: 24.61, color: '#ef4444' },
    { name: 'Light', value: 164813275664, percentage: 23.03, color: '#fbbf24' },
    { name: 'Water', value: 160463660272, percentage: 22.42, color: '#3b82f6' },
    { name: 'Wind', value: 101151239980, percentage: 14.13, color: '#10b981' },
    { name: 'Earth', value: 93860467988, percentage: 13.11, color: '#f59e0b' },
    { name: 'Wood', value: 19034974585, percentage: 2.66, color: '#22c55e' }
  ];

  const formatNumber = (num: number): string => {
    if (num >= 1_000_000_000) {
      return `${(num / 1_000_000_000).toFixed(1)}B`;
    }
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <div className="mt-8">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-gradient-to-r from-transparent via-cyan-400/50 to-cyan-400" />
          <Flame className="h-5 w-5 text-fuchsia-400 animate-torch-flicker" />
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Current KvK <span className="text-gradient-gold">Performance</span>
          </h3>
          <Flame className="h-5 w-5 text-fuchsia-400 animate-torch-flicker" />
          <div className="h-px w-10 bg-gradient-to-l from-transparent via-cyan-400/50 to-cyan-400" />
        </div>

        <div className="flex justify-center">
          <span className="flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-full border border-red-500/50">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
            <span className="text-red-400 text-sm font-bold uppercase">Live</span>
          </span>
        </div>
      </div>

      <div className="glass-card rounded-lg p-5 border-2 border-cyan-500/25 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent" />

        <div className="bg-gradient-to-r from-cyan-500/10 to-violet-600/10 rounded-lg p-5 border border-cyan-500/25 relative overflow-hidden group mb-6">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/8 to-cyan-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

          <div className="flex items-center justify-center gap-3 mb-4 relative z-10">
            <Flame className="text-fuchsia-400 h-5 w-5 animate-torch-flicker" />
            <h4 className="text-lg font-bold text-gradient-gold">KINGDOM 2902</h4>
            <Flame className="text-fuchsia-400 h-5 w-5 animate-torch-flicker" />
          </div>

          <div className="grid grid-cols-3 gap-4 relative z-10">
            <div className="text-center bg-nex-800/60 rounded-lg p-4 border border-cyan-500/20 hover:border-cyan-400/45 transition-colors">
              <Swords className="text-cyan-400 h-6 w-6 mx-auto mb-2" />
              <div className="text-xl font-bold text-white">{formatNumber(154828485282)}</div>
              <div className="text-[10px] text-cyan-200/75 uppercase tracking-wider">Kill Points</div>
            </div>

            <div className="text-center bg-nex-800/60 rounded-lg p-4 border border-violet-500/20 hover:border-violet-400/45 transition-colors">
              <TrendingUp className="text-amber-400 h-6 w-6 mx-auto mb-2" />
              <div className="text-xl font-bold text-white">2nd</div>
              <div className="text-[10px] text-amber-300/70 uppercase tracking-wider">Position</div>
            </div>

            <div className="text-center bg-nex-800/60 rounded-lg p-4 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
              <Shield className="text-emerald-400 h-6 w-6 mx-auto mb-2" />
              <div className="text-xl font-bold text-white">21.64%</div>
              <div className="text-[10px] text-emerald-300/70 uppercase tracking-wider">Share</div>
            </div>
          </div>
        </div>

        <div className="bg-nex-800/40 rounded-lg p-5 border border-cyan-500/12 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-cyan-400 h-5 w-5" />
            <h5 className="text-base font-bold text-cyan-300">Kingdom Rankings</h5>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {kingdomData.map((kingdom) => (
              <div
                key={kingdom.name}
                className={`p-3 rounded-lg transition-all hover:scale-[1.02] ${
                  kingdom.highlight
                    ? 'bg-cyan-500/12 border border-cyan-400/45'
                    : 'bg-nex-800/50 border border-slate-600/25 hover:border-cyan-500/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      kingdom.rank <= 3 ? 'bg-cyan-500/20 text-cyan-300' : 'bg-nex-700/50 text-slate-400'
                    }`}>
                      {kingdom.rank}
                    </div>
                    <div>
                      <div className={`text-sm font-semibold ${kingdom.highlight ? 'text-cyan-200' : 'text-white'}`}>
                        {kingdom.name}
                      </div>
                      <div className="text-xs text-slate-500">{formatNumber(kingdom.value)}</div>
                    </div>
                  </div>
                  <div className={`text-sm font-bold ${kingdom.highlight ? 'text-cyan-400' : 'text-slate-400'}`}>
                    {kingdom.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-nex-800/40 rounded-lg p-5 border border-emerald-500/10 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="text-emerald-400 h-5 w-5" />
            <h5 className="text-base font-bold text-emerald-400">War Camps</h5>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {militaryData.map((camp) => (
              <div
                key={camp.name}
                className="p-3 rounded-lg bg-nex-800/50 border border-slate-600/20 hover:border-opacity-50 transition-colors"
                style={{ '--hover-color': camp.color } as React.CSSProperties}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-base font-bold"
                      style={{ backgroundColor: `${camp.color}20`, color: camp.color }}
                    >
                      {camp.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{camp.name}</div>
                      <div className="text-xs text-slate-500">{formatNumber(camp.value)}</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold" style={{ color: camp.color }}>
                    {camp.percentage}%
                  </div>
                </div>

                <div className="w-full bg-nex-700/50 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full transition-all duration-1000"
                    style={{
                      width: `${camp.percentage}%`,
                      backgroundColor: camp.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-5 border-t border-cyan-500/10 grid grid-cols-4 gap-3 text-center">
          <div className="bg-nex-800/40 rounded-lg p-4 border border-cyan-500/12">
            <div className="text-xl font-bold text-cyan-400">12</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Kingdoms</div>
          </div>
          <div className="bg-nex-800/40 rounded-lg p-4 border border-violet-500/12">
            <div className="text-xl font-bold text-violet-300">715.4B</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Total KP</div>
          </div>
          <div className="bg-nex-800/40 rounded-lg p-4 border border-emerald-500/10">
            <div className="text-xl font-bold text-emerald-400">6</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Camps</div>
          </div>
          <div className="bg-nex-800/40 rounded-lg p-4 border border-emerald-500/10">
            <div className="text-xl font-bold text-emerald-400">2nd</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Rank</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KvKPerformanceChart;
