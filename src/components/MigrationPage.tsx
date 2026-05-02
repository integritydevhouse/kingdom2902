import React from 'react';
import { ArrowLeft, Shield, Crown, Swords, Users, Target, Gift, Zap, Globe, Clock, Trophy, Star, Flame, Castle, Heart, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { KINGDOM_STATS, formatNumber } from '../constants';
import ParticleField from './ParticleField';

const MigrationPage: React.FC = () => {
  const navigate = useNavigate();

  const veteranReqs = [
    { icon: Swords, text: 'Power: 80M+ (preferred)', color: 'text-cyan-400' },
    { icon: Crown, text: 'Technology: T5 unlocked', color: 'text-cyan-400' },
    { icon: Gift, text: 'Tech: minimum 5 gold marches + KvK pop essentials — bring your farms properly prepared for losses.', color: 'text-violet-400' },
    { icon: Target, text: 'Performance: 40M+ kill points per KvK', color: 'text-violet-400' },
  ];

  const risingReqs = [
    { icon: Swords, text: 'Power: 70M+', color: 'text-emerald-400' },
    { icon: Target, text: 'Performance: 30M+ kill points per KvK', color: 'text-emerald-400' },
    { icon: Gift, text: 'Tech: KvK pop essentials — bring your farms properly prepared for losses.', color: 'text-teal-400' },
    { icon: Crown, text: 'Mindset: hunger to learn, adapt, and evolve', color: 'text-teal-400' },
    { icon: Shield, text: 'Path: grow into a front-line Veteran', color: 'text-teal-400' },
  ];

  const benefits = [
    { icon: Gift, title: '5-6 Crystal Chests Daily', desc: 'Generous daily rewards for active members', color: 'from-cyan-500 to-violet-600' },
    { icon: Zap, title: '24/7 KvK Control', desc: 'Round-the-clock coordination & territory management', color: 'from-fuchsia-500 to-violet-600' },
    { icon: Crown, title: 'Active Leadership', desc: 'Dedicated King & Council always available', color: 'from-cyan-400 to-teal-500' },
    { icon: Users, title: 'Global Community', desc: '50% EU, 30% US, 20% Asia — always someone online', color: 'from-emerald-500 to-teal-600' },
    { icon: Trophy, title: '8 KvK Victories', desc: 'Proven track record of winning consecutive wars', color: 'from-red-500 to-orange-600' },
    { icon: Shield, title: 'Fair Play Policy', desc: 'Merit-based MGE, transparent rules, no favoritism', color: 'from-blue-500 to-cyan-600' },
  ];

  return (
    <div className="min-h-screen bg-[#040814] text-white relative overflow-x-hidden">
      <div className="absolute inset-0 rok-expedition-map pointer-events-none opacity-90" />
      <div className="absolute inset-0 pointer-events-none">
        <ParticleField count={28} color="cyan" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-void/95" />
        <div className="absolute top-24 right-[12%] w-40 h-40 rounded-full border border-amber-500/10 border-dashed opacity-40 animate-rotate-slow hidden lg:block" />
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-40 right-1/4 w-[400px] h-[400px] bg-amber-500/6 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24">
        <div className="pt-6 mb-8">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-all group text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Hero Banner */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-300 text-xs font-semibold tracking-widest uppercase mb-5">
            <Castle className="w-3 h-3" />
            Migration Open
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-none mb-4 tracking-tight">
            <span className="text-white">Join</span>{' '}
            <span className="text-gradient-gold">Kingdom 2902</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            Passport season: NOM is recruiting governors who want a Rise of Kingdoms home with real KvK structure—rally discipline, transparent MGE, and a council that answers pings.
          </p>

          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-nex-800/60 border border-cyan-500/25 rounded-full">
            <Crown className="h-4 w-4 text-cyan-400" />
            <span className="text-cyan-200 font-bold text-sm">Mid-High A Seed</span>
            <span className="text-slate-600">|</span>
            <Flame className="h-4 w-4 text-fuchsia-400" />
            <span className="text-fuchsia-200 font-bold text-sm">Imperium Ready</span>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
          <StatCard icon={Crown} label="Kingdom Power" value={`${formatNumber(KINGDOM_STATS.kingdomPower)}+`} color="yellow" />
          <StatCard icon={Swords} label="Kill Points" value="1.2T+" color="red" />
          <StatCard icon={Trophy} label="KvK Victories" value="8" color="emerald" />
          <StatCard icon={Star} label="Consecutive Stars" value="2" color="amber" />
        </div>

        {/* Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
          <RequirementCard
            title="Veteran Warriors | The Vanguard"
            subtitle="Lead the Charge"
            icon={Swords}
            color="yellow"
            intro="We are looking for battle-hardened elites to spearhead our front lines and set the standard for the kingdom."
            requirements={veteranReqs}
            expectations="Lead by example. We need high-octane activity across all KvK phases, and we expect you to be at the center of every major fight."
          />
          <RequirementCard
            title="Rising Commanders | The Future"
            subtitle="Growing with Purpose"
            icon={Shield}
            color="emerald"
            intro="For ambitious governors who have the drive to reach the top. If you have the heart to fight, we have the room for you to grow."
            requirements={risingReqs}
            expectations="Show up, stay active, and push your limits every season."
          />
        </div>

        {/* Kingdom Benefits */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-400/50 to-cyan-400" />
              <Star className="h-5 w-5 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Why Kingdom <span className="text-gradient-gold">2902</span>?</h2>
              <Star className="h-5 w-5 text-cyan-400" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent via-cyan-400/50 to-cyan-400" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b) => {
              const BIcon = b.icon;
              return (
                <div key={b.title} className="glass-card rounded-lg p-5 border border-nex-700/40 hover:border-cyan-400/35 transition-all hover:scale-[1.02] group relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-white/[0.02] to-transparent" />
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${b.color} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform relative`}>
                    <BIcon className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1 relative">{b.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed relative">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Kingdom Info */}
        <div className="glass-card rounded-lg p-5 border border-cyan-500/20 mb-14 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <InfoItem icon={Globe} label="Demographics" value="50% EU / 30% US / 20% Asia" />
            <InfoItem icon={Clock} label="Peak Hours" value="15:00 - 02:00 UTC" />
            <InfoItem icon={Users} label="Main Alliance" value="13M+ Required" />
            <InfoItem icon={Heart} label="Community" value="Active & Friendly" />
          </div>
        </div>

        {/* CTA */}
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-950/25 to-cyan-950/20" />
          <div className="relative glass-card rounded-2xl p-8 sm:p-12 border-2 border-cyan-500/35 text-center overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/55 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/6 via-transparent to-violet-500/6 pointer-events-none" />

            <Castle className="h-12 w-12 text-cyan-400 mx-auto mb-5 relative" />
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 relative">Ready to Migrate?</h2>
            <p className="text-slate-400 text-sm sm:text-base mb-8 max-w-lg mx-auto relative leading-relaxed">
              Apply now through our Discord server. Our migration team will review your profile
              and guide you through the entire process.
            </p>

            <a
              href="https://discord.gg/Fp9hFmPHbY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-black text-lg rounded-xl transition-all hover:scale-105 shadow-xl shadow-cyan-500/20 hover:shadow-violet-500/25 relative"
            >
              <Shield className="h-5 w-5" />
              Apply on Discord
              <ChevronRight className="h-5 w-5" />
            </a>

            <p className="text-slate-600 text-xs mt-6 relative">
              Contact our migration team: Chuck, Felin, Gogane, Gondol, Wisaya, Unlucky
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ElementType; label: string; value: string; color: string }> = ({ icon: Icon, label, value, color }) => {
  const colorMap: Record<string, string> = {
    yellow: 'text-cyan-400 border-cyan-500/40 from-cyan-500/15 to-violet-600/10',
    red: 'text-red-400 border-red-500/40 from-red-500/15 to-orange-600/10',
    emerald: 'text-emerald-400 border-emerald-500/40 from-emerald-500/15 to-green-600/10',
    amber: 'text-violet-400 border-violet-500/40 from-violet-500/15 to-fuchsia-600/10',
  };

  return (
    <div className={`glass-card p-4 border bg-gradient-to-br ${colorMap[color]} hover:scale-105 transition-all group relative overflow-hidden rounded-lg`}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-cyan-500/10 to-transparent" />
      <Icon className={`h-5 w-5 ${colorMap[color].split(' ')[0]} mx-auto mb-1 group-hover:scale-110 transition-transform`} />
      <div className="text-xl font-bold text-white text-center">{value}</div>
      <div className="text-[10px] text-slate-500 uppercase tracking-wider text-center">{label}</div>
    </div>
  );
};

const RequirementCard: React.FC<{
  title: string;
  subtitle: string;
  intro: string;
  expectations: string;
  icon: React.ElementType;
  color: string;
  requirements: Array<{ icon: React.ElementType; text: string; color: string }>;
}> = ({ title, subtitle, intro, expectations, icon: TitleIcon, color, requirements }) => {
  const borderColor = color === 'yellow' ? 'border-cyan-500/30' : 'border-emerald-500/30';
  const bgGrad = color === 'yellow' ? 'from-cyan-500/10 to-violet-600/5' : 'from-emerald-500/10 to-teal-600/5';
  const titleColor = color === 'yellow' ? 'text-cyan-400' : 'text-emerald-400';

  return (
    <div className={`glass-card rounded-xl p-6 border ${borderColor} bg-gradient-to-br ${bgGrad} relative overflow-hidden`}>
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-30" />
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg bg-gradient-to-br ${bgGrad} border ${borderColor}`}>
          <TitleIcon className={`h-5 w-5 ${titleColor}`} />
        </div>
        <div>
          <h3 className={`text-lg font-bold ${titleColor}`}>{title}</h3>
          <p className="text-slate-500 text-xs">{subtitle}</p>
        </div>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">{intro}</p>
      <div className="space-y-3">
        {requirements.map((req, i) => {
          const ReqIcon = req.icon;
          return (
            <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
              <ReqIcon className={`h-4 w-4 ${req.color} flex-shrink-0`} />
              <span>{req.text}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1.5">Expectations</p>
        <p className="text-sm text-slate-300 leading-relaxed">{expectations}</p>
      </div>
    </div>
  );
};

const InfoItem: React.FC<{ icon: React.ElementType; label: string; value: string }> = ({ icon: Icon, label, value }) => (
  <div className="relative">
    <Icon className="h-4 w-4 text-cyan-400 mx-auto mb-1" />
    <p className="text-white font-semibold text-xs">{value}</p>
    <p className="text-slate-600 text-[10px] uppercase tracking-wider">{label}</p>
  </div>
);

export default MigrationPage;
