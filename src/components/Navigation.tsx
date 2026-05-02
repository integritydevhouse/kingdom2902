import React, { useState, useEffect } from 'react';
import { Crown, Menu, X, Shield, Swords, Heart, Youtube, Flame, ScrollText, Award, Castle } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: 'Home', icon: Crown },
    { href: '#announcements', label: 'News', icon: ScrollText },
    { href: '#stats', label: 'Stats', icon: Swords },
    { href: '#about', label: 'About', icon: Shield },
  ];

  const pageLinks = [
    { href: '/mge', label: 'MGE', icon: Award },
    { href: '/migration', label: 'Migration', icon: Castle },
    { href: '/creators', label: 'Creators', icon: Youtube },
    { href: '/gofund2902', label: 'Support', icon: Heart },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-slate-950/85 backdrop-blur-2xl border-b border-cyan-500/25 shadow-[0_10px_38px_rgba(0,0,0,0.55)]'
          : 'bg-slate-950/45 backdrop-blur-xl border-b border-white/5'
      }`}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 rounded-2xl px-2 mt-2 mb-1 border border-cyan-500/10 bg-nex-950/35">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/25 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-gradient-to-br from-cyan-500/15 to-violet-600/15 p-2 rounded-lg border border-cyan-500/25 group-hover:border-cyan-400/50 transition-all">
                <Crown className="h-5 w-5 text-cyan-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-gradient-gold tracking-wider leading-tight">
                NOM
              </span>
              <span className="text-[8px] text-slate-500 tracking-[0.12em] uppercase">
                Rise of Kingdoms
              </span>
              <span className="text-[9px] text-cyan-500/45 tracking-[0.25em] uppercase flex items-center gap-1">
                <Flame className="w-2 h-2 text-fuchsia-400/60" />
Strategic Team Hub
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center bg-nex-900/65 backdrop-blur-md rounded-full border border-cyan-400/30 px-1 py-1 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a key={link.href} href={link.href}
                    className="relative px-3.5 py-1.5 text-slate-300 hover:text-white transition-all group rounded-full hover:bg-cyan-500/10">
                    <span className="flex items-center gap-1.5">
                      <Icon className="h-3 w-3 text-cyan-400/70 group-hover:text-cyan-200 transition-colors" />
                      <span className="text-[11px] font-medium">{link.label}</span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="w-px h-4 bg-cyan-500/15 mx-3" />

            <div className="flex items-center gap-0.5">
              {pageLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a key={link.href} href={link.href}
                    className="px-3 py-1.5 text-slate-300 hover:text-white transition-all group rounded-full hover:bg-cyan-500/10">
                    <span className="flex items-center gap-1.5">
                      <Icon className="h-3 w-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                      <span className="text-[11px] font-medium">{link.label}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Language */}
          <div className="hidden lg:flex items-center gap-2">
            <LanguageSwitcher />
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-white rounded-lg border border-cyan-500/20 bg-nex-900/45 hover:bg-cyan-500/10 transition-colors">
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-2xl border-b border-cyan-500/15 transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-[560px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-4 space-y-1">
          {[...navLinks, ...pageLinks].map((link) => {
            const Icon = link.icon;
            return (
              <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-white hover:bg-cyan-500/10 rounded-lg transition-all border border-transparent hover:border-cyan-500/20">
                <Icon className="h-4 w-4 text-cyan-400/75" />
                <span className="text-sm font-medium">{link.label}</span>
              </a>
            );
          })}
          <div className="h-px bg-cyan-500/10 my-2" />
          <div className="flex items-center gap-3 px-4 py-2">
            <LanguageSwitcher />
            <span className="text-slate-600 text-xs">Language</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
