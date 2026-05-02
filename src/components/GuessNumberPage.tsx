import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Gift, Trophy, Heart, Star, Sparkles, Hash } from 'lucide-react';
import { HERO_BG_URL } from '../constants';

const GuessNumberPage: React.FC = () => {
  const [guess, setGuess] = useState('');
  const [hasWon, setHasWon] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(8);
  const [hasGuessedToday, setHasGuessedToday] = useState(false);
  const [attempts, setAttempts] = useState<string[]>([]);
  const correctNumber = '69';

  useEffect(() => {
    const storedLiked = localStorage.getItem('numberGameLiked') === 'true';
    const storedHasGuessed = localStorage.getItem('lastGuessDate') === new Date().toDateString();
    const storedAttempts = JSON.parse(localStorage.getItem('guessAttempts') || '[]');

    setLiked(storedLiked);
    setHasGuessedToday(storedHasGuessed);
    setAttempts(storedAttempts);
  }, []);

  const handleGuess = () => {
    if (!liked) {
      alert('Please like first to make a guess!');
      return;
    }

    if (hasGuessedToday) {
      alert('You can only guess once per day!');
      return;
    }

    if (guess === correctNumber) {
      setHasWon(true);
      alert('Congratulations! You\'ve won a Daily Flux! Contact Just Adrian to claim your prize.');
    } else {
      alert('Sorry, that\'s not the correct number. Try again tomorrow!');
    }

    const newAttempts = [...attempts, guess];
    setAttempts(newAttempts);
    localStorage.setItem('guessAttempts', JSON.stringify(newAttempts));

    setHasGuessedToday(true);
    localStorage.setItem('lastGuessDate', new Date().toDateString());
  };

  const handleLike = () => {
    if (hasGuessedToday) {
      alert('You\'ve already made your guess today!');
      return;
    }
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount((prev) => (newLiked ? prev + 1 : prev - 1));
    localStorage.setItem('numberGameLiked', newLiked.toString());
  };

  return (
    <div className="min-h-screen rok-scholar-cipher text-emerald-50 relative overflow-x-hidden">
      <div
        className="absolute inset-0 opacity-[0.09] pointer-events-none bg-cover bg-center mix-blend-soft-light"
        style={{ backgroundImage: `url('${HERO_BG_URL}')` }}
      />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_80%_20%,rgba(52,211,153,0.08),transparent_50%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 pt-8 pb-24 flex flex-col lg:flex-row gap-10">
        <Link
          to="/"
          className="lg:absolute lg:top-8 lg:left-4 inline-flex items-center gap-2 text-emerald-200/55 hover:text-teal-200 text-sm font-medium transition-colors order-first"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to stronghold
        </Link>

        <aside className="lg:w-72 shrink-0 lg:pt-20 space-y-6">
          <div className="rounded-2xl border border-emerald-500/20 bg-black/35 backdrop-blur-md p-6 clip-corner">
            <Hash className="h-8 w-8 text-teal-400 mb-4 opacity-80" />
            <h2 className="text-lg font-black text-white leading-tight mb-2">Scholar&apos;s cipher</h2>
            <p className="text-emerald-100/45 text-xs leading-relaxed">
              A separate daily puzzle from the dice hall—same Rise of Kingdoms community, different brain-check. One guess, one winner narrative.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded border border-teal-500/25 text-teal-300/80">K2902</span>
              <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded border border-emerald-500/20 text-emerald-200/60">Daily flux</span>
            </div>
          </div>
          <div className="hidden lg:block h-px bg-gradient-to-r from-emerald-500/30 to-transparent" />
          <p className="hidden lg:block text-[10px] uppercase tracking-[0.35em] text-emerald-600/80 leading-loose">
            RoK fan event · not affiliated with Lilith Games
          </p>
        </aside>

        <div className="flex-1 min-w-0 lg:pt-16">
          <div className="rounded-2xl border border-teal-500/25 bg-gradient-to-br from-black/50 via-emerald-950/20 to-black/50 backdrop-blur-xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/35 to-transparent" />

            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <Sparkles className="h-6 w-6 text-teal-400" />
              <h1 className="text-2xl md:text-3xl font-black text-white text-center tracking-tight">Governor&apos;s number trial</h1>
              <Sparkles className="h-6 w-6 text-teal-400" />
            </div>

            <div className="flex justify-center mb-8">
              <button
                type="button"
                onClick={handleLike}
                className={`px-5 py-2.5 rounded-full border flex items-center gap-2 text-sm font-semibold transition-all ${
                  liked
                    ? 'bg-teal-500/20 border-teal-400/40 text-teal-100'
                    : 'bg-black/35 border-emerald-500/25 text-emerald-100/55 hover:border-teal-400/40'
                }`}
                disabled={hasGuessedToday}
              >
                <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
                {likeCount} oaths
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-10">
              <div className="rounded-xl border border-emerald-500/15 bg-black/40 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="text-teal-400 h-5 w-5" />
                  <h3 className="font-bold text-white text-sm">Recent victors</h3>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    ['Chuck', 'yellow'],
                    ['Vlad', 'zinc'],
                    ['Mighty', 'amber'],
                  ].map(([name, c]) => (
                    <div key={name} className="flex items-center justify-between rounded-lg bg-black/35 px-3 py-2 border border-white/5">
                      <span className={c === 'yellow' ? 'text-amber-300' : c === 'amber' ? 'text-amber-500/80' : 'text-emerald-100/65'}>
                        {name}
                      </span>
                      <Trophy className={`h-4 w-4 ${c === 'yellow' ? 'text-amber-400' : 'text-emerald-500/30'}`} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/15 bg-black/40 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Gift className="text-teal-400 h-5 w-5" />
                  <h3 className="font-bold text-white text-sm">Your ledger</h3>
                </div>
                <div className="space-y-2">
                  {attempts.slice(-3).reverse().map((attempt, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg bg-black/35 px-3 py-2 border border-white/5 text-sm">
                      <span className={attempt === correctNumber ? 'text-amber-300' : 'text-emerald-100/60'}>
                        #{attempts.length - index}: {attempt}
                      </span>
                      {attempt === correctNumber && <Star className="text-amber-400 h-4 w-4 animate-pulse" />}
                    </div>
                  ))}
                  {attempts.length === 0 && (
                    <p className="text-emerald-100/35 text-sm text-center py-3">No attempts inscribed.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="max-w-md mx-auto space-y-4 mb-10">
              <input
                type="number"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Enter your guess…"
                className="w-full bg-black/45 border border-teal-500/25 rounded-xl px-4 py-3.5 text-white placeholder:text-emerald-100/25 focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-500/20 transition-all font-mono text-lg tracking-widest text-center"
                disabled={!liked || hasGuessedToday}
              />

              <button
                type="button"
                onClick={handleGuess}
                disabled={!liked || hasGuessedToday || !guess}
                className={`
                  w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all clip-corner border
                  ${!liked || hasGuessedToday || !guess
                    ? 'bg-zinc-900 text-zinc-600 border-white/5 cursor-not-allowed'
                    : 'bg-gradient-to-r from-teal-700 to-emerald-800 hover:from-teal-600 hover:to-emerald-700 text-white border-teal-400/30 shadow-[0_0_32px_rgba(20,184,166,0.2)]'
                  }
                `}
              >
                {hasGuessedToday ? 'Scroll sealed until tomorrow' : !liked ? 'Like to begin' : 'Submit verdict'}
              </button>
            </div>

            <div className="rounded-xl border border-emerald-500/15 bg-black/35 p-5 text-emerald-100/55 text-sm space-y-2 leading-relaxed">
              <p>• First correct guess of the day wins one Daily Flux—proof to leadership.</p>
              <p>• One submission per governor per day; ties break by timestamp in Discord.</p>
              <p className="text-teal-300/90 font-medium">RoK community fun—keep it fair, keep it NOM.</p>
              {hasWon && <p className="text-amber-300 text-xs pt-2">You cracked the cipher—reach out to claim.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuessNumberPage;
