import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Youtube,
  ExternalLink,
  Play,
  ShieldCheck,
  Swords,
  BrainCircuit,
  Megaphone,
  Crown,
  Star,
  BadgeCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ParticleField from './ParticleField';
import { supabase, Creator } from '../lib/supabase';
import skinsieLogo from '../assets/creators/skinsie-logo.png';

const SKINSIE_CHANNEL_URL = 'https://www.youtube.com/@Skinsie';

const SKINSIE_TAGS = ['ROK', 'GUIDES', 'STRATEGY', 'BUILDS'] as const;

const SKINSIE_DESCRIPTION =
  'Official Rise of Kingdoms Content Creator bringing you the latest news, tips, and strategies. From governor builds to alliance coordination, Skinsie covers it all with energy and expertise.';

const isSkinsieCreator = (c: Creator) =>
  /@skinsie\b/i.test(c.channel_url) || c.handle.trim().toLowerCase() === '@skinsie';

/** Vertical profile card — Skinsie spotlight (reference layout) */
const SkinsieOfficialChart: React.FC = () => (
  <div className="max-w-md mx-auto">
    <div
      className="rounded-[22px] p-px shadow-[0_0_0_1px_rgba(251,191,36,0.12),0_24px_80px_-20px_rgba(245,158,11,0.25)]"
      style={{
        background:
          'linear-gradient(135deg, rgba(251,191,36,0.55) 0%, rgba(234,88,12,0.2) 28%, transparent 55%, transparent 100%)',
      }}
    >
      <article className="rounded-[21px] bg-[#060a12] border border-amber-500/15 overflow-hidden flex flex-col">
        <div className="p-6 sm:p-7 flex flex-col flex-1">
          <div className="flex gap-4 items-start mb-5">
            <div className="shrink-0">
              <div className="rounded-full bg-white p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/30">
                <img
                  src={skinsieLogo}
                  alt="Skinsie"
                  className="w-[5.25rem] h-[5.25rem] sm:w-24 sm:h-24 rounded-full object-cover object-center"
                />
              </div>
            </div>
            <div className="min-w-0 pt-0.5">
              <h3 className="text-2xl sm:text-[1.65rem] font-black tracking-tight text-white leading-none">Skinsie</h3>
              <p className="mt-1.5 text-sm font-semibold text-amber-400 tracking-wide">@Skinsie</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200/70">Rise of Kingdoms Official Content Creator</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            {SKINSIE_TAGS.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-amber-500/35 bg-black/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300/95"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{SKINSIE_DESCRIPTION}</p>

          <a
            href={SKINSIE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-500 to-orange-600 px-4 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-amber-950/40 border border-amber-300/30 hover:from-amber-400 hover:via-amber-400 hover:to-orange-500 transition-all"
          >
            <Play className="h-4 w-4 shrink-0 text-white fill-white" />
            Watch Channel
            <ExternalLink className="h-4 w-4 shrink-0 opacity-95" strokeWidth={2.25} />
          </a>
        </div>
      </article>
    </div>
  </div>
);

const CreatorSkeleton: React.FC = () => (
  <div className="neo-card rounded-2xl p-6 animate-pulse h-full">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-16 h-16 rounded-xl bg-nex-700/60" />
      <div className="flex-1 space-y-2">
        <div className="h-5 bg-nex-700/60 rounded w-1/2" />
        <div className="h-4 bg-nex-700/40 rounded w-1/3" />
      </div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-3 bg-nex-700/40 rounded" />
      <div className="h-3 bg-nex-700/40 rounded w-5/6" />
    </div>
    <div className="h-10 bg-nex-700/50 rounded-lg" />
  </div>
);

const CreatorPromoCard: React.FC<{ creator: Creator; index: number }> = ({ creator, index }) => {
  const [logoError, setLogoError] = useState(false);
  const palette = ['from-cyan-500/20 to-violet-500/10', 'from-amber-500/20 to-orange-500/10', 'from-fuchsia-500/20 to-rose-500/10'];
  const badgePalette = ['text-cyan-300 border-cyan-500/30 bg-cyan-500/10', 'text-amber-300 border-amber-500/30 bg-amber-500/10', 'text-fuchsia-300 border-fuchsia-500/30 bg-fuchsia-500/10'];

  return (
    <article className="neo-card rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:border-cyan-400/35 h-full flex flex-col">
      <div className={`h-1 bg-gradient-to-r ${palette[index % palette.length]}`} />
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-700/60 bg-nex-900/70 shrink-0">
            {creator.logo_url && !logoError ? (
              <img src={creator.logo_url} alt={creator.name} className="w-full h-full object-cover" onError={() => setLogoError(true)} />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center">
                <Youtube className="w-8 h-8 text-white" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-2xl font-black text-white leading-tight">{creator.name}</h3>
              {creator.featured && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-[10px] font-bold uppercase tracking-wide text-cyan-200 shrink-0">
                  <Crown className="w-3 h-3" /> Featured
                </span>
              )}
            </div>
            <p className="text-cyan-300 font-semibold text-sm">{creator.handle}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {(creator.tags || []).slice(0, 4).map((tag) => (
            <span key={tag} className={`text-[10px] px-2.5 py-1 rounded-full border font-bold uppercase tracking-wide ${badgePalette[index % badgePalette.length]}`}>
              {tag}
            </span>
          ))}
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1 min-h-[108px]">{creator.description}</p>

        <a
          href={creator.channel_url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-700 hover:from-cyan-500 hover:to-violet-600 text-white font-bold transition-all"
        >
          <Play className="w-4 h-4 fill-white" />
          Watch on YouTube
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </article>
  );
};

const CreatorsPage: React.FC = () => {
  const navigate = useNavigate();
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreators = async () => {
      const { data } = await supabase
        .from('creators')
        .select('*')
        .order('featured', { ascending: false })
        .order('sort_order', { ascending: true });
      if (data) setCreators(data as Creator[]);
      setLoading(false);
    };
    fetchCreators();
  }, []);

  const highlights = [
    {
      icon: Swords,
      title: 'KvK Tactics',
      text: 'Battle plans, rally discipline, and field fighting breakdowns.',
    },
    {
      icon: BrainCircuit,
      title: 'Commander Builds',
      text: 'Talent paths, pairings, and role optimization by season.',
    },
    {
      icon: Megaphone,
      title: 'Game Promotion',
      text: 'Creators who bring visibility and fresh players to Rise of Kingdoms.',
    },
    {
      icon: ShieldCheck,
      title: 'Trusted Voices',
      text: 'Channels chosen for useful, consistent, and practical content.',
    },
  ];

  return (
    <div className="min-h-screen bg-aurora-2026 text-white relative overflow-x-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <ParticleField count={34} color="cyan" />
        <div className="absolute inset-0 neo-grid-lines opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/35 via-transparent to-void/75" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-300 transition-colors text-sm font-medium mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <header className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/25 bg-cyan-500/10 text-cyan-200 text-[10px] font-bold uppercase tracking-[0.24em] mb-5">
            <Youtube className="w-3 h-3" /> YouTube Creator Network
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] mb-4">
            Rise of Kingdoms
            <span className="text-gradient-gold"> content creators</span>
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            A dedicated page for YouTubers who promote Rise of Kingdoms with guides, strategy, and educational gameplay.
            Discover channels, learn faster, and support creators who grow the community.
          </p>
        </header>

        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <div key={h.title} className="neo-card rounded-2xl p-5 hover:border-cyan-400/30 transition-all">
                <Icon className="w-5 h-5 text-cyan-300 mb-3" />
                <h3 className="text-white font-bold mb-1">{h.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{h.text}</p>
              </div>
            );
          })}
        </section>

        <section className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <BadgeCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl font-black text-white">Official creator spotlight</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-amber-500/35 to-transparent" />
          </div>
          <SkinsieOfficialChart />
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6">
            <Star className="w-4 h-4 text-cyan-300" />
            <h2 className="text-2xl font-black text-white">Featured channels</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/30 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading ? (
              <>
                <CreatorSkeleton />
                <CreatorSkeleton />
                <CreatorSkeleton />
              </>
            ) : creators.filter((c) => !isSkinsieCreator(c)).length > 0 ? (
              creators
                .filter((c) => !isSkinsieCreator(c))
                .map((creator, i) => <CreatorPromoCard key={creator.id} creator={creator} index={i} />)
            ) : creators.length > 0 ? (
              <div className="md:col-span-2 lg:col-span-3 neo-card rounded-2xl p-8 text-center border border-cyan-500/15">
                <p className="text-slate-300 font-semibold">Skinsie is highlighted in the spotlight above.</p>
                <p className="text-slate-500 text-sm mt-2">More creator cards will appear here when added in admin.</p>
              </div>
            ) : (
              <div className="md:col-span-2 lg:col-span-3 neo-card rounded-2xl p-8 text-center">
                <p className="text-slate-300 font-semibold">No creator profiles are published yet.</p>
                <p className="text-slate-500 text-sm mt-2">Add creators in the admin panel to populate this page.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CreatorsPage;
