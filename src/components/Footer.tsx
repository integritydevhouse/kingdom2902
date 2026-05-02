import React from 'react';
import { Shield, Crown, ExternalLink, Flame } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { href: '#hero', label: 'Home' },
    { href: '#announcements', label: 'News' },
    { href: '#stats', label: 'Stats' },
    { href: '#about', label: 'About' },
    { href: '/mge', label: 'MGE' },
    { href: '/migration', label: 'Migration' },
    { href: '/creators', label: 'Creators' },
  ];

  return (
    <footer className="relative py-12 overflow-hidden">
      <div className="absolute inset-0 bg-void" />
      <div className="absolute inset-0 bg-hex-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
              <Crown className="h-4 w-4 text-cyan-300/90" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Alliance Command</div>
              <div className="text-slate-600 text-[10px] flex items-center gap-1 uppercase tracking-widest">
                <Flame className="w-2 h-2 text-fuchsia-400/50" />
                Rise of Kingdoms · Team Platform
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-slate-600 hover:text-cyan-200/80 text-xs transition-colors">
                {link.label}
              </a>
            ))}
            <a href="https://discord.gg/Fp9hFmPHbY" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-cyan-400 text-xs transition-colors flex items-center gap-1">
              Discord <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </nav>
        </div>

        <div className="h-px bg-cyan-500/10 mb-6" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] text-slate-600">
          <p className="flex items-center gap-2">
            <span>{currentYear} Alliance Command</span>
            <span className="text-slate-800">|</span>
            <span>Rise of Kingdoms is © Lilith Games — this site is a fan / alliance hub, not official</span>
          </p>
          <div className="flex items-center gap-4">
            <a href="/admin" className="text-slate-700 hover:text-slate-400 transition-colors flex items-center gap-1">
              <Shield className="h-2.5 w-2.5" /> Admin
            </a>
            <a href="https://outsourcingpro.ro" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-cyan-500/50 transition-colors">
              outsourcingpro.ro
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
