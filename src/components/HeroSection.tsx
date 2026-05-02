import React, { useState } from 'react';
import { Crown, Star, Shield, Swords, Target, Users, Award, Zap, Gift, Trophy, Clock, X, Globe, Calendar, Flame, Castle, ChevronRight, Sparkles } from 'lucide-react';
import ParticleField from './ParticleField';
import CurrentKvKModal from './CurrentKvKModal';

const HeroSection: React.FC = () => {
  const [showBarbFortModal, setShowBarbFortModal] = useState(false);
  const [showKvKModal, setShowKvKModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/x.jpg')`,
        }}
      />

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-void/92 to-void" />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/25 via-transparent to-violet-950/20" />
      <div className="absolute inset-0 bg-holo-grid opacity-70" />

      {/* Vignette */}
      <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 200px 60px rgba(0,0,0,0.7)' }} />

      <div className="absolute inset-0 bg-battle-pattern opacity-15" />
      <ParticleField count={16} color="cyan" />

      {/* Top decorative line */}
      <div className="absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />

      <div className="container max-w-6xl mx-auto px-4 relative z-10 py-20 pt-28">
        <div className="text-center">

          {/* Main Title */}
          <div className="relative animate-slide-up opacity-0" style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-96 h-96 bg-cyan-500/12 blur-[150px] rounded-full" />
            </div>

            {/* Ornamental Divider */}
            <div className="flex items-center justify-center gap-5 mt-4 mb-2">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-cyan-400/55" />
              <div className="relative">
                <Crown className="h-7 w-7 text-cyan-300" />
                <div className="absolute inset-0 animate-pulse">
                  <Crown className="h-7 w-7 text-cyan-400/35 blur-sm" />
                </div>
              </div>
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-cyan-400/55" />
            </div>

            <h1 className="relative text-6xl md:text-8xl font-extrabold tracking-tight leading-[0.95] mt-4">
              <span className="text-cyan-200 drop-shadow-[0_0_28px_rgba(34,211,238,0.25)]">2902</span>
            </h1>
          </div>


          {/* Primary CTA */}
          <div className="mt-12 animate-slide-up opacity-0" style={{ animationDelay: '0.25s' }}>
            <a
              href="https://discord.gg/Fp9hFmPHbY"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 px-10 py-4 overflow-hidden rounded-xl font-black text-base transition-all hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 transition-all group-hover:from-indigo-500 group-hover:via-blue-500 group-hover:to-violet-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400/60 to-violet-500/55 rounded-xl blur-lg opacity-45 group-hover:opacity-75 transition-opacity" />
              <DiscordIcon className="h-5 w-5 relative z-10 text-white" />
              <span className="relative z-10 text-white">Join Us</span>
              <ChevronRight className="h-5 w-5 relative z-10 text-white/80 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mt-6 animate-slide-up opacity-0" style={{ animationDelay: '0.3s' }}>
            <HeroButton href="#about" icon={Shield} label="About" />
            <HeroButton onClick={() => setShowKvKModal(true)} icon={Swords} label="KVK Stats" accent="orange" />
            <HeroButton href="/mge" icon={Award} label="MGE Calendar" />
            <HeroButton onClick={() => setShowBarbFortModal(true)} icon={Gift} label="Raffle" accent="emerald" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-2 max-w-2xl mx-auto mt-12 animate-slide-up opacity-0" style={{ animationDelay: '0.4s' }}>
            <HeroStat value="18B+" label="Power" icon={Crown} />
            <HeroStat value="1.2T+" label="Kill Points" icon={Swords} />
            <HeroStat value="8" label="Victories" icon={Trophy} />
            <HeroStat value="2" label="Stars" icon={Star} />
          </div>

          {/* Info Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto mt-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <InfoPanel
              title="Alliance profile"
              icon={Castle}
              items={[
                { icon: Crown, text: 'Structured leadership and clear standards' },
                { icon: Users, text: 'Active core roster and coordinated participation' },
                { icon: Globe, text: 'Global time-zone coverage' },
                { icon: Clock, text: 'Daily operation windows' },
              ]}
            />
            <InfoPanel
              title="Recruitment standards"
              icon={Sparkles}
              items={[
                { icon: Target, text: 'Veterans: 40M+ KP per KvK' },
                { icon: Target, text: 'Rising: 30M+ KP per KvK' },
                { icon: Gift, text: '4–5 crystal chests daily (active roster)' },
                { icon: Zap, text: 'Structured rallies · 24/7 ops coverage' },
              ]}
            />
          </div>

          {/* Futuristic command dock */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            {[
              { icon: Swords, label: 'KvK Intel', href: '/elite' },
              { icon: Award, label: 'MGE Queue', href: '/mge' },
              { icon: Castle, label: 'Migration', href: '/migration' },
              { icon: Users, label: 'Recruitment', href: 'https://discord.gg/Fp9hFmPHbY', external: true },
            ].map((dock) => {
              const DockIcon = dock.icon;
              return (
                <a
                  key={dock.label}
                  href={dock.href}
                  target={dock.external ? '_blank' : undefined}
                  rel={dock.external ? 'noopener noreferrer' : undefined}
                  className="group hud-panel rounded-xl px-4 py-2.5 text-xs text-slate-300 hover:text-white transition-all hover:scale-[1.02]"
                >
                  <span className="flex items-center gap-2">
                    <DockIcon className="h-3.5 w-3.5 text-cyan-300/90 group-hover:text-cyan-200" />
                    <span className="font-semibold tracking-wide">{dock.label}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in opacity-0" style={{ animationDelay: '1s' }}>
        <span className="text-slate-600 text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-cyan-500/25 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-cyan-400/70 rounded-full animate-bounce" />
        </div>
      </div>

      {/* Calendar FAB */}
      <button
        onClick={() => setShowCalendarModal(true)}
        className="fixed bottom-5 right-5 p-3 bg-nex-900/90 border border-cyan-500/30 rounded-full opacity-30 hover:opacity-100 transition-all z-40 hover:border-cyan-400/55 hover:shadow-[0_0_22px_rgba(34,211,238,0.2)] group backdrop-blur-sm"
        title="Event Calendar"
      >
        <Calendar className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
      </button>

      {showBarbFortModal && <BarbFortModal onClose={() => setShowBarbFortModal(false)} />}
      {showKvKModal && <CurrentKvKModal onClose={() => setShowKvKModal(false)} />}
      {showCalendarModal && <CalendarModal onClose={() => setShowCalendarModal(false)} />}
    </section>
  );
};

/* ── Sub-components ── */

const HeroButton: React.FC<{
  onClick?: () => void;
  href?: string;
  icon: React.ElementType;
  label: string;
  accent?: 'cyan' | 'orange' | 'emerald';
}> = ({ onClick, href, icon: Icon, label, accent = 'cyan' }) => {
  const accents = {
    cyan: 'border-cyan-500/35 text-cyan-100/90 hover:border-cyan-400/60 hover:bg-cyan-500/10',
    orange: 'border-orange-500/30 text-orange-200/90 hover:border-orange-500/60 hover:bg-orange-500/10',
    emerald: 'border-emerald-500/30 text-emerald-200/90 hover:border-emerald-500/60 hover:bg-emerald-500/10',
  };
  const Component = href ? 'a' : 'button';
  const props = href ? { href } : { onClick };

  return (
    <Component
      {...props}
      className={`group px-4 py-2 text-xs font-semibold border bg-nex-900/50 backdrop-blur-sm rounded-lg ${accents[accent]} transition-all hover:scale-105`}
    >
      <span className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
        {label}
      </span>
    </Component>
  );
};

const DiscordIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.32 4.37A19.8 19.8 0 0 0 15.49 3c-.23.41-.5.95-.68 1.38a18.6 18.6 0 0 0-5.62 0A13.5 13.5 0 0 0 8.51 3c-1.67.28-3.3.74-4.83 1.37C.67 8.91-.14 13.29.27 17.61a19.9 19.9 0 0 0 5.92 2.99c.48-.66.9-1.36 1.25-2.1-.69-.26-1.34-.58-1.95-.95.16-.12.31-.24.46-.37 3.77 1.76 7.85 1.76 11.57 0 .15.13.3.25.46.37-.61.37-1.26.69-1.95.95.35.74.77 1.44 1.25 2.1 2.15-.48 4.16-1.5 5.92-2.99.49-5.01-.84-9.35-2.88-13.24ZM8.03 14.99c-1.11 0-2.02-1.02-2.02-2.27 0-1.26.9-2.28 2.02-2.28 1.12 0 2.03 1.03 2.02 2.28 0 1.25-.9 2.27-2.02 2.27Zm7.94 0c-1.11 0-2.02-1.02-2.02-2.27 0-1.26.9-2.28 2.02-2.28 1.12 0 2.03 1.03 2.02 2.28 0 1.25-.9 2.27-2.02 2.27Z" />
  </svg>
);

const HeroStat: React.FC<{ value: string; label: string; icon: React.ElementType }> = ({ value, label, icon: Icon }) => (
  <div className="group relative text-center p-3 rounded-lg border border-cyan-500/15 bg-nex-900/40 backdrop-blur-sm hover:border-cyan-400/35 transition-all">
    <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-cyan-500/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <Icon className="h-4 w-4 text-cyan-500/55 mx-auto mb-1 group-hover:text-cyan-300 transition-colors" />
    <div className="text-lg md:text-xl font-black text-white">{value}</div>
    <div className="text-[9px] text-slate-500 uppercase tracking-widest">{label}</div>
  </div>
);

const InfoPanel: React.FC<{
  title: string;
  icon: React.ElementType;
  items: Array<{ icon: React.ElementType; text: string }>;
}> = ({ title, icon: TitleIcon, items }) => (
  <div className="rounded-xl border border-cyan-500/15 bg-nex-900/45 backdrop-blur-sm p-4 text-left hover:border-cyan-400/30 transition-colors">
    <h3 className="text-xs font-bold text-cyan-300/90 mb-3 flex items-center gap-2 uppercase tracking-wider">
      <TitleIcon className="h-3.5 w-3.5" />
      {title}
      <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/25 to-transparent" />
    </h3>
    <div className="grid grid-cols-1 gap-1.5">
      {items.map((item, i) => {
        const ItemIcon = item.icon;
        return (
          <div key={i} className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 transition-colors">
            <ItemIcon className="h-3 w-3 text-cyan-500/45 flex-shrink-0" />
            <span>{item.text}</span>
          </div>
        );
      })}
    </div>
  </div>
);

const BarbFortModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={onClose}>
    <div className="rounded-2xl p-6 max-w-lg w-full border border-emerald-500/30 bg-void/95 backdrop-blur-xl relative" onClick={(e) => e.stopPropagation()}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Gift className="text-emerald-400 h-5 w-5" />
          <h2 className="text-lg font-bold text-white">Barb Fort Raffle</h2>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      <div className="space-y-3 text-sm">
        <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20">
          <h3 className="font-bold text-emerald-400 mb-1 flex items-center gap-2 text-sm">
            <Target className="h-4 w-4" />
            How it works
          </h3>
          <p className="text-slate-400 text-xs">Complete requirements weekly. 1 entry per 100 forts. Top 10 get bonus entries.</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-nex-900/60 rounded-xl p-4 border border-cyan-500/20">
            <h3 className="font-bold text-cyan-300 mb-2 text-xs uppercase tracking-wider">Weekly (140 forts)</h3>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li className="flex items-center gap-2"><Star className="h-3 w-3 text-cyan-400 flex-shrink-0" /> 5 USD Flux + 10 Green King gifts</li>
              <li className="flex items-center gap-2"><Star className="h-3 w-3 text-cyan-400 flex-shrink-0" /> Top 10: 2x 5 USD Flux</li>
            </ul>
          </div>
          <div className="bg-nex-900/60 rounded-xl p-4 border border-violet-500/20">
            <h3 className="font-bold text-violet-300 mb-2 text-xs uppercase tracking-wider">Offseason (Top 20)</h3>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li className="flex items-center gap-2"><Trophy className="h-3 w-3 text-violet-400 flex-shrink-0" /> 20 USD + 2x 10 USD + 3x 5 USD</li>
            </ul>
          </div>
        </div>
      </div>

      <button onClick={onClose} className="mt-5 w-full px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-green-700 text-white font-bold text-sm rounded-xl hover:from-emerald-500 hover:to-green-600 transition-all border border-emerald-500/40">
        Got it!
      </button>
    </div>
  </div>
);

const CalendarModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [playerProfile, setPlayerProfile] = useState('');
  const [duration, setDuration] = useState('60');

  const generateGoogleCalendarUrl = () => {
    if (!eventTitle || !eventDate || !eventTime) return null;
    const startDateTime = new Date(`${eventDate}T${eventTime}`);
    const endDateTime = new Date(startDateTime.getTime() + parseInt(duration) * 60000);
    const fmt = (d: Date) => d.toISOString().replace(/-|:|\.\d{3}/g, '').slice(0, 15) + 'Z';
    const params = new URLSearchParams({
      action: 'TEMPLATE', text: eventTitle,
      dates: `${fmt(startDateTime)}/${fmt(endDateTime)}`,
      details: playerProfile ? `Player Profile: ${playerProfile}` : 'NOM Alliance Event',
      location: 'Kingdom #2902',
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const handleAddToCalendar = () => { const url = generateGoogleCalendarUrl(); if (url) window.open(url, '_blank'); };

  const inputCls = "w-full bg-nex-900/80 border border-slate-700/60 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-slate-600";

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="rounded-2xl p-6 max-w-md w-full border border-cyan-500/30 bg-void/95 backdrop-blur-xl relative" onClick={(e) => e.stopPropagation()}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Calendar className="text-cyan-400 h-5 w-5" />
            <h2 className="text-lg font-bold text-white">Add Event to Calendar</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"><X className="w-4 h-4 text-slate-400" /></button>
        </div>
        <div className="space-y-3">
          <input type="text" value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} placeholder="Event name..." className={inputCls} />
          <div className="grid grid-cols-2 gap-3">
            <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className={inputCls} />
            <input type="time" value={eventTime} onChange={(e) => setEventTime(e.target.value)} className={inputCls} />
          </div>
          <select value={duration} onChange={(e) => setDuration(e.target.value)} className={inputCls}>
            <option value="30">30 min</option><option value="60">1 hour</option><option value="120">2 hours</option><option value="180">3 hours</option><option value="240">4 hours</option>
          </select>
          <input type="url" value={playerProfile} onChange={(e) => setPlayerProfile(e.target.value)} placeholder="Player profile URL (optional)" className={inputCls} />
          <button onClick={handleAddToCalendar} disabled={!eventTitle || !eventDate || !eventTime}
            className="w-full py-3 bg-gradient-to-r from-cyan-600 to-violet-700 text-white font-bold text-sm rounded-xl hover:from-cyan-500 hover:to-violet-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 border border-cyan-500/40">
            <Calendar className="w-4 h-4" /> Add to Google Calendar
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
