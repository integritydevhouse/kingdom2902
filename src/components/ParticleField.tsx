import React, { useMemo } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface Ember {
  id: number;
  x: number;
  startY: number;
  size: number;
  duration: number;
  delay: number;
}

interface ParticleFieldProps {
  count?: number;
  color?: 'gold' | 'fire' | 'ember' | 'cyan' | 'blue';
}

const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 50,
  color = 'gold'
}) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i): Particle => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.1,
    }));
  }, [count]);

  const embers = useMemo(() => {
    return Array.from({ length: Math.floor(count / 3) }, (_, i): Ember => ({
      id: i,
      x: Math.random() * 100,
      startY: 80 + Math.random() * 20,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 5,
    }));
  }, [count]);

  const colorConfig = {
    gold: {
      particle: 'bg-yellow-400',
      glow: 'rgba(255, 215, 0, 0.4)',
      line: 'via-yellow-500/20',
      orbit: 'border-yellow-500/10',
      orbitDot: 'bg-yellow-400',
      orbitGlow: 'rgba(255, 215, 0, 0.3)',
    },
    fire: {
      particle: 'bg-orange-500',
      glow: 'rgba(255, 107, 53, 0.4)',
      line: 'via-orange-500/20',
      orbit: 'border-orange-500/10',
      orbitDot: 'bg-orange-400',
      orbitGlow: 'rgba(255, 107, 53, 0.3)',
    },
    ember: {
      particle: 'bg-red-500',
      glow: 'rgba(220, 20, 60, 0.4)',
      line: 'via-red-500/15',
      orbit: 'border-red-500/10',
      orbitDot: 'bg-red-400',
      orbitGlow: 'rgba(220, 20, 60, 0.3)',
    },
    cyan: {
      particle: 'bg-yellow-400',
      glow: 'rgba(255, 215, 0, 0.4)',
      line: 'via-yellow-500/20',
      orbit: 'border-yellow-500/10',
      orbitDot: 'bg-yellow-400',
      orbitGlow: 'rgba(255, 215, 0, 0.3)',
    },
    blue: {
      particle: 'bg-amber-400',
      glow: 'rgba(245, 158, 11, 0.4)',
      line: 'via-amber-500/20',
      orbit: 'border-amber-500/10',
      orbitDot: 'bg-amber-400',
      orbitGlow: 'rgba(245, 158, 11, 0.3)',
    },
  };

  const config = colorConfig[color];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full ${config.particle}`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.size}px ${config.glow}`,
          }}
        />
      ))}

      {(color === 'fire' || color === 'ember' || color === 'gold') && embers.map((ember) => (
        <div
          key={`ember-${ember.id}`}
          className="absolute rounded-full bg-gradient-to-t from-orange-600 via-yellow-500 to-yellow-300"
          style={{
            left: `${ember.x}%`,
            bottom: `${100 - ember.startY}%`,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            animation: `ember-rise ${ember.duration}s ease-out infinite`,
            animationDelay: `${ember.delay}s`,
            boxShadow: `0 0 ${ember.size * 3}px ${ember.size}px rgba(255, 107, 53, 0.5)`,
          }}
        />
      ))}

      <div className="absolute inset-0">
        {[...Array(4)].map((_, i) => (
          <div
            key={`line-${i}`}
            className={`absolute h-px bg-gradient-to-r from-transparent ${config.line} to-transparent`}
            style={{
              top: `${25 + i * 18}%`,
              left: '-10%',
              right: '-10%',
              animation: `shimmer ${10 + i * 2}s linear infinite`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
      </div>

      <div
        className={`absolute left-1/4 top-1/4 w-[500px] h-[500px] rounded-full border ${config.orbit}`}
        style={{
          animation: 'rotate-slow 80s linear infinite',
        }}
      >
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 ${config.orbitDot} rounded-full`}
          style={{
            boxShadow: `0 0 10px 5px ${config.orbitGlow}`,
          }}
        />
      </div>

      <div
        className={`absolute right-1/4 bottom-1/4 w-[350px] h-[350px] rounded-full border ${config.orbit}`}
        style={{
          animation: 'rotate-slow 60s linear infinite reverse',
        }}
      >
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 ${config.orbitDot} rounded-full`}
          style={{
            boxShadow: `0 0 8px 4px ${config.orbitGlow}`,
          }}
        />
      </div>

      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-gradient-radial from-yellow-500/5 to-transparent blur-2xl" />
      <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-gradient-radial from-orange-500/5 to-transparent blur-2xl" />
    </div>
  );
};

export default ParticleField;
