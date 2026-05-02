import React, { useState, useEffect } from 'react';
import { Droplet, Heart, Lock, ScrollText, Clock, ArrowLeft } from 'lucide-react';
import { Wheel } from 'react-custom-roulette';

const FountainPage: React.FC = () => {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [hasSpun, setHasSpun] = useState(false);

  useEffect(() => {
    const lockTime = localStorage.getItem('wheelLockTime');
    if (lockTime) {
      const remainingTime = parseInt(lockTime) - Date.now();
      if (remainingTime > 0) {
        setTimeLeft(remainingTime);
        setIsLocked(true);
      } else {
        localStorage.removeItem('wheelLockTime');
      }
    }

    const spunToday = localStorage.getItem('spunToday');
    if (spunToday === 'true') {
      setHasSpun(true);
    }
  }, []);

  useEffect(() => {
    if (timeLeft === null) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === null || prev <= 1000) {
          clearInterval(timer);
          setIsLocked(false);
          localStorage.removeItem('wheelLockTime');
          return null;
        }
        return prev - 1000;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (ms: number) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((ms % (1000 * 60)) / 1000);
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const data = [
    { option: '1 Flux Script Daily 😊', style: { backgroundColor: '#22c55e', textColor: '#ffffff' } },
    { option: 'You\'re Not Lucky Today 😢', style: { backgroundColor: '#ef4444', textColor: '#ffffff' } },
    { option: 'You\'re Not Lucky Today 😢', style: { backgroundColor: '#ef4444', textColor: '#ffffff' } },
    { option: 'You\'re Not Lucky Today 😢', style: { backgroundColor: '#ef4444', textColor: '#ffffff' } }
  ];

  const handleSpinClick = () => {
    if (isLocked) {
      alert('The wheel is locked! Please wait for the timer to expire.');
      return;
    }

    if (!liked) {
      alert('Please like Adrian\'s Fountain first to spin the wheel!');
      return;
    }

    if (hasSpun) {
      alert('You can only spin once per day after liking!');
      return;
    }
    
    if (!mustSpin) {
      const randomNum = Math.random();
      const newPrizeNumber = randomNum <= 0.01 ? 0 : Math.floor(Math.random() * (data.length - 1)) + 1;
      
      setPrizeNumber(newPrizeNumber);
      setMustSpin(true);
      setHasSpun(true);
      localStorage.setItem('spunToday', 'true');

      if (newPrizeNumber === 0) {
        const lockDuration = 3 * 60 * 60 * 1000; // 3 hours
        const lockUntil = Date.now() + lockDuration;
        localStorage.setItem('wheelLockTime', lockUntil.toString());
        setTimeLeft(lockDuration);
        setIsLocked(true);
      }
    }
  };

  const handleLikeClick = () => {
    if (hasSpun) {
      alert('You\'ve already spun today!');
      return;
    }
    setLiked(!liked);
    setLikeCount(prevCount => liked ? prevCount - 1 : prevCount + 1);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div 
        className="relative py-24 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.95)), url('https://w0.peakpx.com/wallpaper/919/279/HD-wallpaper-video-game-rise-of-kingdoms.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute top-4 left-4">
          <a 
            href="/" 
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </a>
        </div>

        <div className="container max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl p-8 shadow-xl border border-blue-500/20">
            <div className="flex flex-col items-center space-y-8">
              <div className="flex items-center justify-center space-x-4">
                <Droplet className="text-blue-400 h-8 w-8" />
                <h1 className="text-3xl font-bold text-white">Adrian's Fountain</h1>
                <Droplet className="text-blue-400 h-8 w-8" />
              </div>

              <div className="text-center space-y-4">
                <p className="text-xl text-gray-300">
                  Try your luck daily for a chance to win a Flux Script!
                </p>
                <div className="flex justify-center">
                  <button
                    onClick={handleLikeClick}
                    className={`p-3 rounded-full transition-all duration-300 flex items-center space-x-2 ${
                      liked 
                        ? 'bg-pink-500/20 text-pink-500' 
                        : 'bg-slate-700/50 text-gray-400 hover:bg-pink-500/20 hover:text-pink-500'
                    }`}
                    disabled={hasSpun}
                  >
                    <Heart className={`h-6 w-6 ${liked ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">{likeCount} Likes</span>
                  </button>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20 w-full">
                <div className="flex items-center mb-4">
                  <ScrollText className="text-blue-400 h-6 w-6 mr-2" />
                  <h2 className="text-xl font-semibold text-white">Rules:</h2>
                </div>
                <ul className="text-gray-300 space-y-3 list-disc list-inside">
                  <li>To spin, you need to like the post.</li>
                  <li>To claim a prize, you need to send proof in private to Just Adrian on ROK.</li>
                  <li>The wheel will be locked for 3 hours after winning a Flux Script.</li>
                </ul>
              </div>
              
              <div className="flex flex-col items-center space-y-6">
                <div className="relative">
                  {isLocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 rounded-full z-10">
                      <Lock className="h-16 w-16 text-yellow-500 mb-2" />
                      {timeLeft && (
                        <div className="flex items-center text-yellow-500 font-bold">
                          <Clock className="h-5 w-5 mr-2" />
                          {formatTime(timeLeft)}
                        </div>
                      )}
                    </div>
                  )}
                  <Wheel
                    mustStartSpinning={mustSpin}
                    prizeNumber={prizeNumber}
                    data={data}
                    textColors={data.map(item => item.style.textColor)}
                    backgroundColors={data.map(item => item.style.backgroundColor)}
                    onStopSpinning={() => {
                      setMustSpin(false);
                      if (prizeNumber === 0) {
                        alert('Congratulations! 😊 You\'ve won the Flux Script Daily! The wheel is now locked for 3 hours.');
                      } else {
                        alert('Sorry! 😢 Better luck next time!');
                      }
                    }}
                    outerBorderColor="#1e40af"
                    outerBorderWidth={3}
                    innerRadius={0}
                    radiusLineColor="#60a5fa"
                    radiusLineWidth={1}
                    fontSize={16}
                    perpendicularText={true}
                  />
                </div>
                
                <button
                  className={`${
                    isLocked || hasSpun
                      ? 'bg-gray-600 cursor-not-allowed'
                      : liked 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-gray-600 cursor-not-allowed'
                  } text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 flex items-center space-x-2`}
                  onClick={handleSpinClick}
                  disabled={mustSpin || !liked || isLocked || hasSpun}
                >
                  {isLocked ? (
                    <>
                      <Lock className="h-5 w-5" />
                      <span>Wheel Locked</span>
                    </>
                  ) : hasSpun ? (
                    <>
                      <Lock className="h-5 w-5" />
                      <span>Already Spun Today</span>
                    </>
                  ) : (
                    <>
                      <Droplet className="h-5 w-5" />
                      <span>{liked ? 'Spin the Wheel' : 'Like to Spin'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FountainPage;