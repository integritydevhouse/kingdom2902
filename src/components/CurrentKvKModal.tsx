import React, { useState, useEffect } from 'react';
import { X, Trophy, Crown, Star, Zap, Target, Flame } from 'lucide-react';

interface CurrentKvKModalProps {
  onClose: () => void;
}

const CurrentKvKModal: React.FC<CurrentKvKModalProps> = ({ onClose }) => {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimationComplete(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const kingdomData = [
    { name: 'Kingdom 1875', value: 285257882295, percentage: 21.71, rank: 1 },
    { name: 'Kingdom 1365', value: 282508946340, percentage: 21.51, rank: 2 },
    { name: 'Kingdom 2489', value: 262126942716, percentage: 19.95, rank: 3 },
    { name: 'Kingdom 2748', value: 137244747084, percentage: 10.44, rank: 4 },
    { name: 'Kingdom 2902', value: 97643389333, percentage: 7.43, rank: 5, highlight: true },
    { name: 'Kingdom 2666', value: 94538129042, percentage: 7.19, rank: 6 },
    { name: 'Kingdom 3265', value: 66992692577, percentage: 5.1, rank: 7 },
    { name: 'Kingdom 3500', value: 54035657617, percentage: 4.11, rank: 8 },
    { name: 'Kingdom 1682', value: 33019736569, percentage: 2.51, rank: 9 }
  ];

  const militaryData = [
    { name: 'Wind', value: 380152335673, percentage: 28.94, color: '#10b981' },
    { name: 'Earth', value: 352250574872, percentage: 26.82, color: '#f59e0b' },
    { name: 'Fire', value: 316162600333, percentage: 24.07, color: '#ef4444' },
    { name: 'Water', value: 264802612695, percentage: 20.16, color: '#3b82f6' }
  ];

  const formatNumber = (num: number): string => {
    if (num >= 1_000_000_000) {
      return `${(num / 1_000_000_000).toFixed(1)}B`;
    }
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="glass-card rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto border-2 border-yellow-500/30 relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

        <div className="sticky top-0 bg-stone-900/98 backdrop-blur-xl border-b border-yellow-500/20 p-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <Flame className="h-7 w-7 text-orange-400 animate-torch-flicker" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">Last KVK <span className="text-gradient-gold">Performance</span></h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors group"
          >
            <X className="w-6 h-6 text-stone-400 group-hover:text-white transition-colors" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-lg p-5 border border-yellow-500/30 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/5 to-yellow-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

            <div className="flex items-center justify-center gap-3 mb-4 relative z-10">
              <Crown className="text-yellow-400 h-5 w-5" />
              <h4 className="text-lg font-bold text-gradient-gold">KINGDOM 2902</h4>
              <Star className="text-yellow-400 h-5 w-5" />
            </div>

            <div className="grid grid-cols-3 gap-4 relative z-10">
              <div className="text-center bg-stone-800/60 rounded-lg p-4 border border-yellow-500/20">
                <Zap className="text-yellow-400 h-6 w-6 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">{formatNumber(97643389333)}</div>
                <div className="text-[10px] text-yellow-300/70 uppercase tracking-wider">Kill Points</div>
              </div>

              <div className="text-center bg-stone-800/60 rounded-lg p-4 border border-amber-500/20">
                <Target className="text-amber-400 h-6 w-6 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">5th</div>
                <div className="text-[10px] text-amber-300/70 uppercase tracking-wider">Position</div>
              </div>

              <div className="text-center bg-stone-800/60 rounded-lg p-4 border border-emerald-500/20">
                <Trophy className="text-emerald-400 h-6 w-6 mx-auto mb-2" />
                <div className="text-xl font-bold text-white">7.43%</div>
                <div className="text-[10px] text-emerald-300/70 uppercase tracking-wider">Share</div>
              </div>
            </div>
          </div>

          <div className="bg-stone-800/40 rounded-lg p-5 border border-yellow-500/10">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="text-yellow-400 h-5 w-5" />
              <h5 className="text-base font-bold text-yellow-400">Kingdom Rankings</h5>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {kingdomData.map((kingdom) => (
                <div
                  key={kingdom.name}
                  className={`p-3 rounded-lg transition-all ${
                    kingdom.highlight
                      ? 'bg-yellow-500/15 border border-yellow-500/40'
                      : 'bg-stone-800/50 border border-stone-600/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        kingdom.rank <= 3 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-stone-600/50 text-stone-400'
                      }`}>
                        {kingdom.rank}
                      </div>
                      <div>
                        <div className={`text-sm font-semibold ${kingdom.highlight ? 'text-yellow-300' : 'text-white'}`}>
                          {kingdom.name}
                        </div>
                        <div className="text-xs text-stone-500">{formatNumber(kingdom.value)}</div>
                      </div>
                    </div>
                    <div className={`text-sm font-bold ${kingdom.highlight ? 'text-yellow-400' : 'text-stone-400'}`}>
                      {kingdom.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-stone-800/40 rounded-lg p-5 border border-emerald-500/10">
            <div className="flex items-center gap-2 mb-4">
              <Target className="text-emerald-400 h-5 w-5" />
              <h5 className="text-base font-bold text-emerald-400">War Camps</h5>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {militaryData.map((camp) => (
                <div
                  key={camp.name}
                  className="p-4 rounded-lg bg-stone-800/50 border border-stone-600/20"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                        style={{ backgroundColor: `${camp.color}20`, color: camp.color }}
                      >
                        {camp.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{camp.name}</div>
                        <div className="text-xs text-stone-500">{formatNumber(camp.value)}</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold" style={{ color: camp.color }}>
                      {camp.percentage}%
                    </div>
                  </div>

                  <div className="w-full bg-stone-700/50 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{
                        width: animationComplete ? `${camp.percentage}%` : '0%',
                        backgroundColor: camp.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-stone-700/30 grid grid-cols-4 gap-3 text-center">
            <div className="bg-stone-800/40 rounded-lg p-4 border border-yellow-500/10">
              <div className="text-xl font-bold text-yellow-400">9</div>
              <div className="text-[10px] text-stone-500 uppercase tracking-wider">Kingdoms</div>
            </div>
            <div className="bg-stone-800/40 rounded-lg p-4 border border-amber-500/10">
              <div className="text-xl font-bold text-amber-400">1.31T</div>
              <div className="text-[10px] text-stone-500 uppercase tracking-wider">Total KP</div>
            </div>
            <div className="bg-stone-800/40 rounded-lg p-4 border border-emerald-500/10">
              <div className="text-xl font-bold text-emerald-400">4</div>
              <div className="text-[10px] text-stone-500 uppercase tracking-wider">Camps</div>
            </div>
            <div className="bg-stone-800/40 rounded-lg p-4 border border-emerald-500/10">
              <div className="text-xl font-bold text-emerald-400">5th</div>
              <div className="text-[10px] text-stone-500 uppercase tracking-wider">Rank</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentKvKModal;
