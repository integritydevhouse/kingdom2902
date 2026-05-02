import React from 'react';
import { Handshake, Users, HeartHandshake, Radio, Shield, MessageSquare } from 'lucide-react';

const pillars = [
  {
    icon: Handshake,
    title: 'Alliance First',
    text: 'In Rise of Kingdoms, progress comes from mutual support: helps, coordinated research, and disciplined map organization.',
  },
  {
    icon: Users,
    title: '24/7 Coordination',
    text: 'A global community active across time zones: someone is always online for rallies, defense, and territory decisions.',
  },
  {
    icon: HeartHandshake,
    title: 'Real Community',
    text: 'NOM is more than a tag. It is a group of players that grows together, supports each other, and plays for long-term strategy.',
  },
];

const CommunitySection: React.FC = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 neo-grid-lines opacity-40 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/25 bg-cyan-500/10 text-cyan-200 text-[10px] font-bold uppercase tracking-[0.22em] mb-4">
            <Radio className="h-3 w-3" />
            Team Game DNA
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Rise of Kingdoms is
            <span className="text-gradient-gold"> teamplay first</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base mt-4 leading-relaxed">
            The full UX is built around community gameplay: clear information, fast access to key sections,
            and a premium experience for both new and veteran governors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="neo-card rounded-2xl p-6 transition-all hover:-translate-y-1">
                <div className="w-11 h-11 rounded-xl border border-cyan-500/25 bg-cyan-500/10 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-cyan-300" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="neo-card rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="h-4 w-4 text-emerald-300" />
              <span className="text-xs uppercase tracking-wider text-slate-500">Discipline</span>
            </div>
            <p className="text-sm text-white font-semibold">Rally timing, target focus, and clear calls.</p>
          </div>
          <div className="neo-card rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="h-4 w-4 text-violet-300" />
              <span className="text-xs uppercase tracking-wider text-slate-500">Communication</span>
            </div>
            <p className="text-sm text-white font-semibold">Discord channels and council updates for everyone.</p>
          </div>
          <div className="neo-card rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-cyan-300" />
              <span className="text-xs uppercase tracking-wider text-slate-500">Onboarding</span>
            </div>
            <p className="text-sm text-white font-semibold">Fast onboarding flow for newly migrated players.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
