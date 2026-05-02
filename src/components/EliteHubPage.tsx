import React from 'react';
import {
  Zap,
  Swords,
  Trophy,
  Users,
  ChevronRight,
  Hexagon,
  Radar,
  Orbit,
  Sparkles,
  Castle,
  Target,
  ArrowRight,
} from 'lucide-react';
import Navigation from './Navigation';
import Footer from './Footer';
import ParticleField from './ParticleField';

const pillars = [
  {
    icon: Swords,
    title: 'KvK Execution',
    desc: 'Structured rallies, camp discipline, and shot-calling built for serious RoK warfare.',
    accent: 'from-cyan-500/20 to-transparent',
    border: 'border-cyan-500/30',
  },
  {
    icon: Trophy,
    title: 'MGE & Events',
    desc: 'Transparent schedules, top-player tracking, and council-backed competition.',
    accent: 'from-violet-500/20 to-transparent',
    border: 'border-violet-500/30',
  },
  {
    icon: Users,
    title: 'Migration Lane',
    desc: 'Fast onboarding, Discord intel, and a kingdom that rewards movers—not tourists.',
    accent: 'from-fuchsia-500/20 to-transparent',
    border: 'border-fuchsia-500/30',
  },
  {
    icon: Target,
    title: 'A-Seed Trajectory',
    desc: 'Mid–high seed momentum with imperium-ready macro and long-term roster depth.',
    accent: 'from-amber-500/15 to-transparent',
    border: 'border-amber-500/25',
  },
];

const EliteHubPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-void text-white overflow-x-hidden">
      <Navigation />

      <section className="relative min-h-[92vh] flex flex-col justify-center pt-20 pb-16">
        <div className="absolute inset-0 bg-cyber-mesh" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute inset-0 bg-hex-pattern opacity-50" />
        <div className="pointer-events-none absolute inset-8 md:inset-14 border border-cyan-500/10 rounded-sm [mask-image:linear-gradient(to_bottom,black_0%,transparent_15%,transparent_85%,black_100%)]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[120%] w-px -translate-x-1/2 bg-gradient-to-b from-cyan-400/0 via-cyan-400/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />
        </div>
        <ParticleField count={55} color="cyan" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-nex-900/60 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-200/90 backdrop-blur-md">
              <Radar className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              Command layer · K2902
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              <Orbit className="h-3 w-3 text-violet-400/70" />
              Rise of Kingdoms
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
            <span className="block text-slate-100">Elite</span>
            <span className="text-gradient-gold drop-shadow-[0_0_80px_rgba(34,211,238,0.25)]">
              War Room
            </span>
          </h1>

          <p className="max-w-xl text-sm md:text-base text-slate-400 leading-relaxed mb-10">
            Rise of Kingdoms: Lost Crusade rewards alliances that coordinate. This hub is the premium briefing layer for NOM—KvK tempo, MGE transparency, and migration without guesswork.
          </p>

          <div className="flex flex-wrap gap-3 mb-14">
            <a
              href="https://discord.gg/Fp9hFmPHbY"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-8 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600 opacity-95" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
              <span className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 opacity-40 blur-lg transition-opacity group-hover:opacity-70" />
              <Sparkles className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Enter Discord</span>
              <ChevronRight className="relative z-10 h-4 w-4 opacity-80 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="/migration"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-nex-900/50 px-6 py-3.5 text-sm font-semibold text-cyan-100 backdrop-blur-sm transition-all hover:border-cyan-400/55 hover:bg-nex-800/60 hover:shadow-cyber"
            >
              <Castle className="h-4 w-4 text-cyan-400" />
              Migration brief <ArrowRight className="h-4 w-4 opacity-60" />
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/60 bg-nex-950/40 px-5 py-3.5 text-sm font-medium text-slate-400 transition-all hover:border-slate-600 hover:text-slate-200"
            >
              Main site
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl">
            {[
              { k: '18B+', l: 'Kingdom power' },
              { k: '1.2T+', l: 'Kill points' },
              { k: '8', l: 'KvK wins' },
              { k: '24/7', l: 'War ops' },
            ].map((s) => (
              <div
                key={s.l}
                className="relative overflow-hidden rounded-xl border border-cyan-500/15 bg-nex-900/40 p-4 backdrop-blur-sm transition-all hover:border-cyan-400/35 hover:shadow-cyber"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
                <Hexagon className="h-4 w-4 text-cyan-500/50 mb-2" />
                <div className="text-xl font-black text-white">{s.k}</div>
                <div className="text-[9px] uppercase tracking-widest text-slate-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent" />
      </section>

      <section className="relative py-20 border-t border-cyan-500/10">
        <div className="absolute inset-0 bg-nex-950" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
                Why <span className="text-gradient-gold">RoK players</span> choose this node
              </h2>
              <p className="text-slate-500 text-sm max-w-lg">
                HUD-style clarity: what we optimize for, how we fight, and where you plug in—without the noise.
              </p>
            </div>
            <a
              href="/mge"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <Zap className="h-4 w-4" />
              Open MGE intel
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className={`group relative overflow-hidden rounded-2xl border ${p.border} bg-nex-900/50 p-6 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:shadow-cyber-lg`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-60`} />
                  <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-cyan-400/5 blur-3xl" />
                  <div className="relative flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/30">
                      <Icon className="h-6 w-6 text-cyan-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1.5">{p.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-20 overflow-hidden border-t border-violet-500/10">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-nex-950 to-void" />
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-slate-500 mb-4">
            Final vector
          </p>
          <h3 className="text-2xl md:text-4xl font-black text-white mb-4">
            Ready when your passport is.
          </h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-8">
            Pull charts, meet council, lock your move window—then spawn into a kingdom that plays like an alliance.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/migration"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 px-8 py-3 text-sm font-bold text-white shadow-cyber-lg transition-transform hover:scale-[1.02]"
            >
              Start migration
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href="https://discord.gg/Fp9hFmPHbY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-nex-900/60 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-500/40 transition-colors"
            >
              <Users className="h-4 w-4" />
              Talk to recruiters
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EliteHubPage;
