import React from 'react';
import { Shield, Trophy, Crown, Users, Target, Database, Award, Calendar, Swords, Flame, Castle } from 'lucide-react';

const AboutSection: React.FC = () => {
  const leadership = [
    { role: 'King', members: ['Fluffy'], icon: Crown, accent: '#22d3ee' },
    { role: 'Alliance Relations', members: ['Fluffy', 'Stinnes', 'Mary', 'Adrian'], icon: Shield, accent: '#a78bfa' },
    { role: 'Events', members: ['SnuSnu', 'Mier'], icon: Calendar, accent: '#f97316' },
    { role: 'Migration', members: ['Chuck', 'Felin', 'Gogane', 'Gondol', 'Wisaya', 'Unlucky'], icon: Users, accent: '#10b981' },
    { role: 'Territory', members: ['Mary', 'Mier', 'Unlucky'], icon: Target, accent: '#ef4444' },
    { role: 'Data', members: ['Snu', 'Brub', 'Adrian'], icon: Database, accent: '#f59e0b' },
    { role: 'War Lead', members: ['Fluffy', 'Clown', 'Mighty', 'Adrian', 'Brock'], icon: Swords, accent: '#ef4444' },
    { role: 'R4 Support', members: ['Pit', 'Nathan', 'Jazz', 'Bug', 'Mama Nem'], icon: Users, accent: '#f97316' },
  ];

  const values = [
    { icon: Shield, title: 'Unity', desc: 'Fight as one united force in every battle', accent: '#22d3ee' },
    { icon: Crown, title: 'Leadership', desc: 'Active and dedicated council guiding our path', accent: '#fde68a' },
    { icon: Award, title: 'Fair Play', desc: 'Merit-based recognition for all warriors', accent: '#10b981' },
  ];

  const achievements = [
    { icon: Flame, title: '2 Stars', desc: 'Consecutive KvK victories', accent: '#e879f9' },
    { icon: Trophy, title: '8 Victories', desc: 'Total KvK triumphs', accent: '#f97316' },
    { icon: Swords, title: 'Level 18', desc: 'Consistent performance', accent: '#10b981' },
  ];

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-void" />
      <div className="absolute inset-0 bg-stone-texture pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-transparent to-cyan-950/10 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-4 clip-shield px-6 py-2 border border-cyan-500/15 bg-nex-900/40">
            <Castle className="h-4 w-4 text-cyan-400/70" />
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-slate-500">Kingdom chronicle</span>
            <Castle className="h-4 w-4 text-cyan-400/70 scale-x-[-1]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            The <span className="text-gradient-gold">Alliance</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed">
            We are a structured Rise of Kingdoms team focused on clear coordination, fair event standards, and long-term progression.
          </p>
          <p className="text-slate-600 text-[10px] uppercase tracking-[0.28em] mt-3">Roster · council · values</p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {values.map((v) => {
            const VIcon = v.icon;
            return (
              <div key={v.title} className="group rounded-xl p-6 bg-nex-900/45 border border-cyan-500/10 hover:border-cyan-400/30 transition-all hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute top-0 left-4 right-4 h-px" style={{ background: `linear-gradient(to right, transparent, ${v.accent}30, transparent)` }} />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `radial-gradient(circle at 50% 100%, ${v.accent}06, transparent 60%)` }} />
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 relative" style={{ backgroundColor: `${v.accent}10`, border: `1px solid ${v.accent}20` }}>
                  <VIcon className="h-5 w-5" style={{ color: v.accent }} />
                </div>
                <h4 className="text-base font-bold text-white mb-1.5 relative">{v.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed relative">{v.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {achievements.map((a) => {
            const AIcon = a.icon;
            return (
              <div key={a.title} className="group relative rounded-xl p-6 bg-nex-900/45 border border-cyan-500/10 hover:border-cyan-400/30 transition-all hover:-translate-y-1 text-center">
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `radial-gradient(circle at 50% 0%, ${a.accent}08, transparent 50%)` }} />
                <AIcon className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform relative" style={{ color: a.accent }} />
                <div className="text-2xl font-black text-white mb-1 relative">{a.title}</div>
                <p className="text-xs text-slate-500 relative">{a.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Leadership Council */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <Crown className="h-4 w-4 text-cyan-400/65" />
              <h3 className="text-lg font-bold text-white">Leadership Council</h3>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/25 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {leadership.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.role} className="group rounded-xl p-4 bg-nex-900/45 border border-cyan-500/10 hover:border-cyan-400/25 transition-all relative overflow-hidden">
                  <div className="absolute top-0 left-3 right-3 h-px" style={{ background: `linear-gradient(to right, transparent, ${item.accent}25, transparent)` }} />

                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${item.accent}10`, border: `1px solid ${item.accent}15` }}>
                      <Icon className="h-3.5 w-3.5" style={{ color: item.accent }} />
                    </div>
                    <h4 className="text-xs font-bold" style={{ color: item.accent }}>{item.role}</h4>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.members.map((member) => (
                      <span key={member} className="px-2 py-1 bg-nex-800/60 rounded-md text-[10px] text-slate-400 border border-cyan-500/10 hover:border-cyan-400/35 hover:text-slate-200 transition-colors">
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Join CTA */}
        <div className="relative rounded-2xl p-8 md:p-12 text-center overflow-hidden border border-cyan-500/20 bg-nex-900/40">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06),transparent_70%)]" />

          <Castle className="h-10 w-10 text-cyan-400/70 mx-auto mb-5 relative" />
          <h3 className="text-2xl font-black text-white mb-3 relative">Answer the rally</h3>
          <p className="text-slate-500 text-sm mb-7 max-w-md mx-auto relative leading-relaxed">
            If you value discipline, consistency, and organized teamwork, join our alliance operations and community.
          </p>
          <a href="https://discord.gg/Fp9hFmPHbY" target="_blank" rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 px-8 py-3 overflow-hidden rounded-xl font-bold text-sm transition-all hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-violet-700 group-hover:from-cyan-500 group-hover:to-violet-600 transition-all" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/35 to-violet-600/35 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            <Shield className="h-4 w-4 relative z-10 text-white" />
            <span className="relative z-10 text-white">Join Discord</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
