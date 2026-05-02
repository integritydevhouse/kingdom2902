import { KingdomStats } from './types';

export const KINGDOM_STATS: KingdomStats = {
  kingdomNumber: 2902,
  allianceName: 'NOM',
  kingdomPower: 18_097_596_788,
  killPoints: 642_601_765_027,
  achievements: '2 stars in a row',
  description: 'Rise of Kingdoms alliance — competitive KvK, transparent MGE, global roster',
  lastUpdated: 'April 2026 (alliance snapshot)'
};

export const HERO_BG_URL = 'https://w0.peakpx.com/wallpaper/919/279/HD-wallpaper-video-game-rise-of-kingdoms.jpg';

export const formatNumber = (num: number): string => {
  if (num >= 1_000_000_000) {
    return `${(num / 1_000_000_000).toFixed(0)}B`;
  }
  return new Intl.NumberFormat('en-US').format(num);
};