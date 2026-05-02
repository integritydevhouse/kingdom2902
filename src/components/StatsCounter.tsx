import React, { useEffect, useState, useRef } from 'react';
import { formatNumber } from '../constants';

interface StatsCounterProps {
  end: number;
  duration?: number;
  label: string;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const StatsCounter: React.FC<StatsCounterProps> = ({
  end,
  duration = 2000,
  label,
  prefix = '',
  suffix = '',
  className = 'text-white'
}) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (counterRef.current) {
      observer.observe(counterRef.current);
    }
    
    return () => {
      observer.disconnect();
    };
  }, []);
  
  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number | null = null;
    let animationFrameId: number;
    
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };
    
    animationFrameId = requestAnimationFrame(step);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [end, duration, isVisible]);
  
  return (
    <div ref={counterRef}>
      <div className={`text-3xl sm:text-4xl md:text-5xl font-bold ${className} mb-2`}>
        {prefix}{count}{suffix}
      </div>
      {label && <div className="text-gray-400 font-medium text-sm sm:text-base">{label}</div>}
    </div>
  );
};

export default StatsCounter;