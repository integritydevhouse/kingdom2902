import React, { useState, useEffect } from 'react';
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, ArrowLeft, Trophy, Gift, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_BG_URL } from '../constants';

const DicePage: React.FC = () => {
  const [rolling, setRolling] = useState(false);
  const [diceNumber, setDiceNumber] = useState(1);
  const [hasRolled, setHasRolled] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12);
  const [rollHistory, setRollHistory] = useState<number[]>([]);

  useEffect(() => {
    const storedLiked = localStorage.getItem('diceLiked') === 'true';
    const storedHistory = JSON.parse(localStorage.getItem('diceHistory') || '[]');
    setLiked(storedLiked);
    setRollHistory(storedHistory);

    const lastRollDate = localStorage.getItem('lastRollDate');
    const today = new Date().toDateString();
    setHasRolled(lastRollDate === today);
  }, []);

  const getDiceIcon = (number: number, size: 'lg' | 'sm' = 'lg') => {
    const cls = size === 'lg' ? 'h-24 w-24 md:h-28 md:w-28' : 'h-9 w-9';
    const color = 'text-rose-200';
    const baseClass = `${cls} transition-all duration-300 drop-shadow-[0_0_12px_rgba(251,113,133,0.35)]`;
    switch (number) {
      case 1: return <Dice1 className={`${baseClass} ${color}`} />;
      case 2: return <Dice2 className={`${baseClass} ${color}`} />;
      case 3: return <Dice3 className={`${baseClass} ${color}`} />;
      case 4: return <Dice4 className={`${baseClass} ${color}`} />;
      case 5: return <Dice5 className={`${baseClass} ${color}`} />;
      case 6: return <Dice6 className={`${baseClass} ${color}`} />;
      default: return <Dice1 className={`${baseClass} ${color}`} />;
    }
  };

  const handleRoll = () => {
    if (!liked) {
      alert('Please like first to roll the dice!');
      return;
    }

    if (hasRolled) {
      alert('You can only roll once per day!');
      return;
    }

    setRolling(true);

    let count = 0;
    const interval = setInterval(() => {
      setDiceNumber(Math.floor(Math.random() * 6) + 1);
      count++;

      if (count > 15) {
        clearInterval(interval);
        const finalNumber = Math.floor(Math.random() * 6) + 1;
        setDiceNumber(finalNumber);
        setRolling(false);
        setHasRolled(true);

        const newHistory = [...rollHistory, finalNumber];
        setRollHistory(newHistory);
        localStorage.setItem('diceHistory', JSON.stringify(newHistory));

        const today = new Date().toDateString();
        localStorage.setItem('lastRollDate', today);

        setTimeout(() => {
          if (finalNumber === 6) {
            alert('Congratulations! You won a Flux Script! Contact Just Adrian to claim your prize.');
          } else {
            alert('Better luck next time! Come back tomorrow for another chance.');
          }
        }, 500);
      }
    }, 100);
  };

  const handleLike = () => {
    if (hasRolled) {
      alert('You\'ve already rolled today!');
      return;
    }
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount((prev) => (newLiked ? prev + 1 : prev - 1));
    localStorage.setItem('diceLiked', newLiked.toString());
  };

  return (
    <div className="min-h-screen rok-dice-chamber text-amber-50 relative overflow-x-hidden">
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none bg-cover bg-center mix-blend-luminosity"
        style={{ backgroundImage: `url('${HERO_BG_URL}')` }}
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      <div className="absolute top-24 left-8 w-32 h-32 border border-rose-500/10 rotate-45 rounded-sm hidden lg:block" />
      <div className="absolute bottom-32 right-10 w-24 h-24 border border-amber-500/10 -rotate-12 rounded-full hidden lg:block" />

      <div className="relative z-10 px-4 pt-8 pb-24 max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-rose-200/60 hover:text-amber-200 text-sm font-medium transition-colors mb-10 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Return to kingdom gate
        </Link>

        <div className="clip-scroll border border-rose-500/25 bg-black/45 backdrop-blur-xl shadow-[0_0_80px_rgba(190,18,60,0.12)] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          <div className="absolute -top-20 right-0 w-64 h-64 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center mb-10">
            <p className="text-[10px] font-black uppercase tracking-[0.45em] text-rose-300/50 mb-4">NOM · Rise of Kingdoms</p>
            <div className="flex items-center justify-center gap-3 mb-4">
              <Gift className="text-amber-400 h-7 w-7" />
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">War hall dice</h1>
              <Gift className="text-amber-400 h-7 w-7" />
            </div>
            <p className="text-rose-100/45 text-sm max-w-md mx-auto leading-relaxed">
              A light community ritual for Kingdom 2902—roll once per day. Snakes eyes to Sun Tzu: only a natural six unlocks the Flux script prize.
            </p>
          </div>

          <div className="flex justify-center mb-10">
            <button
              type="button"
              onClick={handleLike}
              className={`px-5 py-2.5 rounded-full border transition-all flex items-center gap-2 text-sm font-semibold ${
                liked
                  ? 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                  : 'bg-black/30 border-rose-500/20 text-rose-100/60 hover:border-rose-400/50'
              }`}
              disabled={hasRolled}
            >
              <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
              Seal your entry · {likeCount}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-12">
            <div className="rounded-xl border border-rose-500/15 bg-black/35 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="text-amber-400 h-5 w-5" />
                <h2 className="font-bold text-white text-sm uppercase tracking-wider">Hall of fortune</h2>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  ['Mighty', 'gold'],
                  ['Chuck', 'slate'],
                  ['Vlad', 'amber'],
                ].map(([name, tier]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between rounded-lg px-3 py-2 bg-black/40 border border-white/5"
                  >
                    <span className={tier === 'gold' ? 'text-amber-300 font-medium' : 'text-rose-100/70'}>{name}</span>
                    <Star className={`h-4 w-4 ${tier === 'gold' ? 'text-amber-400 animate-pulse' : 'text-rose-400/40'}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-rose-500/15 bg-black/35 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Gift className="text-amber-400 h-5 w-5" />
                <h2 className="font-bold text-white text-sm uppercase tracking-wider">Recent casts</h2>
              </div>
              <div className="space-y-2">
                {rollHistory.slice(-3).reverse().map((roll, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg px-3 py-2 bg-black/40 border border-white/5">
                    <div className="flex items-center gap-3">
                      {getDiceIcon(roll, 'sm')}
                      <span className={roll === 6 ? 'text-amber-300' : 'text-rose-100/60'}>
                        Cast #{rollHistory.length - index}
                      </span>
                    </div>
                    {roll === 6 && <Star className="text-amber-400 h-4 w-4 animate-pulse" />}
                  </div>
                ))}
                {rollHistory.length === 0 && (
                  <p className="text-center text-rose-100/35 text-sm py-4">No rolls yet—bless the dice.</p>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className={`transition-transform duration-300 ${rolling ? 'animate-bounce' : 'hover:scale-105'}`}>
              <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-b from-black/50 to-rose-950/30 p-6 shadow-inner">
                {getDiceIcon(diceNumber, 'lg')}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRoll}
              disabled={rolling || !liked || hasRolled}
              className={`
                clip-corner px-12 py-4 font-black text-sm uppercase tracking-[0.2em] transition-all
                ${rolling || !liked || hasRolled
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/5'
                  : 'bg-gradient-to-r from-rose-700 to-amber-700 hover:from-rose-600 hover:to-amber-600 text-white border border-amber-500/30 shadow-[0_0_40px_rgba(225,29,72,0.25)] hover:scale-[1.02]'
                }
              `}
            >
              {hasRolled ? 'Return at dawn' : rolling ? 'Rolling…' : !liked ? 'Like to unlock' : 'Cast the dice'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DicePage;
