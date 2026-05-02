import { Heart, Zap, Shield, Bot, Crown, ChevronRight, AlertTriangle, ArrowLeft, Star, Flame, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ParticleField from './ParticleField';

const costs = [
  {
    icon: Crown,
    name: 'Statsmaster TitleBot',
    description:
      'Fort rally tracking, city finder, gift tracking, rank management, Discord verification, DKP workflows, and kingdom data scanning.',
    price: 450,
    period: 'year',
    color: 'from-cyan-500 to-violet-600',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/25',
    badge: 'Core Tool',
  },
  {
    icon: Shield,
    name: 'Website Hosting',
    description:
      'Premium NVMe hosting for kingdom operations: fast delivery, high uptime, and room for expansion.',
    price: 60,
    period: 'year',
    color: 'from-blue-500 to-cyan-500',
    textColor: 'text-blue-300',
    borderColor: 'border-blue-500/25',
    badge: 'Infrastructure',
  },
  {
    icon: Bot,
    name: 'AI Tools',
    description:
      'Content and operations support tools used to publish updates, maintain pages, and keep alliance data organized.',
    price: 50,
    period: 'year',
    color: 'from-emerald-500 to-teal-500',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/25',
    badge: 'Automation',
  },
];

const total = costs.reduce((sum, c) => sum + c.price, 0);

const donors = [
  '★ Bug',
  'Mama Nem',
  'TS',
  'GhostJew',
  'Adrian',
  'bruno',
  'Mary',
  'Gallows',
  'Mier',
  'bambam',
  'kar33m',
  'clem',
  'Jazz',
  'Rana',
  'Floss',
  'Paron',
  'Someone',
  'Chesnut',
  'VT',
  'Push Monkey',
  'McMilion',
  'Philippa',
  'Rza',
  'Fowlaar',
  'Blazik',
];

const donationsTotal = 456;

export default function DonationPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-aurora-2026 text-white relative overflow-x-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <ParticleField count={32} color="cyan" />
        <div className="absolute inset-0 neo-grid-lines opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-transparent to-void/80" />
        <div className="absolute top-0 left-1/4 w-[520px] h-[520px] bg-cyan-500/8 rounded-full blur-[120px]" />
        <div className="absolute top-28 right-1/4 w-[460px] h-[460px] bg-violet-500/8 rounded-full blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-16">
        <div className="pt-6 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors group text-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
        </div>

        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-300 text-xs font-semibold tracking-widest uppercase mb-5">
            <Wallet className="w-3 h-3" />
            Community Support
          </div>

          <h1 className="text-4xl sm:text-6xl font-black leading-none mb-4 tracking-tight">
            <span className="text-white">Support Alliance</span>
            <br />
            <span className="text-gradient-gold">Infrastructure</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Donations keep our Rise of Kingdoms operations online: tools, hosting, and systems that help the whole team perform better.
          </p>
        </header>

        <section className="grid grid-cols-3 gap-3 mb-10">
          <div className="neo-card rounded-xl p-4 sm:p-6 text-center">
            <p className="text-2xl sm:text-3xl font-black text-cyan-300 mb-0.5">3</p>
            <p className="text-slate-500 text-xs">Active Services</p>
          </div>
          <div className="neo-card rounded-xl p-4 sm:p-6 text-center">
            <p className="text-2xl sm:text-3xl font-black text-violet-300 mb-0.5">${total}</p>
            <p className="text-slate-500 text-xs">Annual Cost</p>
          </div>
          <div className="neo-card rounded-xl p-4 sm:p-6 text-center">
            <p className="text-2xl sm:text-3xl font-black text-emerald-300 mb-0.5">100%</p>
            <p className="text-slate-500 text-xs">Transparent</p>
          </div>
        </section>

        <section className="neo-card rounded-2xl p-6 sm:p-8 mb-10">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-black text-white">Supporters Wall</h2>
            <div className="inline-flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5">
              <Star className="w-3.5 h-3.5 text-cyan-300 fill-cyan-300" />
              <span className="text-cyan-300 font-bold text-sm">${donationsTotal} raised</span>
              <span className="text-slate-500 text-xs ml-1">by {donors.length} supporters</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {donors.map((name, i) => {
              const isSpecial = name.startsWith('★');
              const displayName = isSpecial ? name.slice(2) : name;
              return (
                <div
                  key={i}
                  className={`rounded-xl px-3.5 py-2 transition-all duration-200 border ${
                    isSpecial
                      ? 'bg-cyan-500/10 border-cyan-400/40 text-cyan-200'
                      : 'bg-nex-900/60 border-slate-700/60 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black ${isSpecial ? 'bg-cyan-300 text-cyan-950' : 'bg-slate-600 text-white'}`}>
                      {displayName[0].toUpperCase()}
                    </div>
                    <span className="text-sm font-semibold">{isSpecial ? `★ ${displayName}` : name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-3 mb-10">
          <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
            <span className="w-6 h-px bg-cyan-500" />
            Funding Breakdown
          </h2>

          {costs.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.name} className={`neo-card border ${item.borderColor} rounded-xl p-4 sm:p-5`}>
                <div className="flex items-start sm:items-center justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className={`w-10 h-10 flex-shrink-0 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-white font-bold text-sm sm:text-base">{item.name}</h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-nex-900 ${item.textColor} border ${item.borderColor}`}>{item.badge}</span>
                      </div>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className={`text-2xl sm:text-3xl font-black ${item.textColor}`}>${item.price}</p>
                    <p className="text-slate-500 text-xs">/ {item.period}</p>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="neo-card rounded-xl p-4 sm:p-5 border border-cyan-500/25">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs mb-0.5">Total annual cost</p>
                <p className="text-white font-bold text-sm sm:text-base">Infrastructure + automation stack</p>
              </div>
              <div className="text-right">
                <p className="text-3xl sm:text-4xl font-black text-cyan-300">${total}</p>
                <p className="text-slate-500 text-xs">per year</p>
              </div>
            </div>
          </div>
        </section>

        <section className="neo-card rounded-2xl p-8 sm:p-10 text-center border border-violet-500/30 mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-xl flex items-center justify-center mx-auto mb-5 shadow-xl shadow-cyan-500/25">
            <Heart className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Ready to Contribute?</h2>
          <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
            Every contribution helps maintain tools and services that support daily alliance operations.
          </p>

          <a
            href="https://www.paypal.me/adrianrok"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-violet-700 hover:from-cyan-500 hover:to-violet-600 text-white font-bold py-3 px-8 rounded-xl text-base transition-all duration-200 transform hover:scale-105 shadow-xl shadow-cyan-500/25 mb-6"
          >
            Donate via PayPal
            <ChevronRight className="w-4 h-4" />
          </a>

          <div className="inline-flex items-start gap-2 bg-red-950/40 border border-red-500/35 rounded-xl px-4 py-3 text-left max-w-sm mx-auto">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-200 text-xs font-medium">
              Select <span className="font-bold">Friends and Family</span> when sending to reduce transaction fees.
            </p>
          </div>
        </section>

        <section className="grid sm:grid-cols-2 gap-3 mb-10">
          <div className="neo-card rounded-xl p-4">
            <Zap className="w-5 h-5 text-cyan-300 mb-2" />
            <h4 className="font-bold text-white text-sm mb-1">Competitive Edge</h4>
            <p className="text-slate-400 text-xs leading-relaxed">Advanced tracking and alliance tooling support stronger execution in every season.</p>
          </div>
          <div className="neo-card rounded-xl p-4">
            <Shield className="w-5 h-5 text-blue-300 mb-2" />
            <h4 className="font-bold text-white text-sm mb-1">Always Online</h4>
            <p className="text-slate-400 text-xs leading-relaxed">Reliable infrastructure keeps pages, data, and communication resources available 24/7.</p>
          </div>
          <div className="neo-card rounded-xl p-4">
            <Bot className="w-5 h-5 text-emerald-300 mb-2" />
            <h4 className="font-bold text-white text-sm mb-1">Smart Automation</h4>
            <p className="text-slate-400 text-xs leading-relaxed">Automation helps us maintain clear updates and accurate alliance information.</p>
          </div>
          <div className="neo-card rounded-xl p-4">
            <Flame className="w-5 h-5 text-violet-300 mb-2" />
            <h4 className="font-bold text-white text-sm mb-1">Community First</h4>
            <p className="text-slate-400 text-xs leading-relaxed">Support goes directly into shared services that benefit the entire community.</p>
          </div>
        </section>

        <div className="text-center pb-4 border-t border-slate-800/60 pt-8">
          <p className="text-slate-500 text-xs">Questions? Contact leadership on Discord.</p>
        </div>
      </div>
    </div>
  );
}
