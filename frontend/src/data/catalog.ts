import type { BotStrategy, CouponItem, RegionOption, SquadOption } from '../types/guild';
export const REGIONS: RegionOption[] = [
  { code: 'BD', name: 'Bangladesh', serverZone: 'BD', pingMs: 12 },
  { code: 'IND', name: 'India', serverZone: 'IND', pingMs: 18 },
  { code: 'ID', name: 'Indonesia', serverZone: 'ID', pingMs: 42 },
  { code: 'ME', name: 'Middle East', serverZone: 'ME', pingMs: 55 },
  { code: 'PK', name: 'Pakistan', serverZone: 'PK', pingMs: 28 },
  { code: 'VN', name: 'Vietnam', serverZone: 'VN', pingMs: 48 },
  { code: 'TH', name: 'Thailand', serverZone: 'TH', pingMs: 38 },
  { code: 'BR', name: 'Brazil', serverZone: 'BR', pingMs: 180 },
  { code: 'NA', name: 'North America', serverZone: 'NA', pingMs: 160 },
];
export const REGION_OPTIONS = REGIONS;
export const SQUAD_OPTIONS: SquadOption[] = [
  { bots: 1, title: 'Solo', subtitle: '1 bot', credits: 1, note: '1 credit' },
  { bots: 2, title: 'Duo', subtitle: '2 bots', credits: 2, note: '1 credit each' },
  { bots: 3, title: 'Trio', subtitle: '3 bots', credits: 3, note: '1 credit each' },  
  { bots: 4, title: 'Full Squad', subtitle: '4 bots', credits: 4, note: '1 credit each' },
];
export const BOT_STRATEGIES: BotStrategy[] = [
  { id: 'balanced-farm', name: 'Balanced Farm', description: 'Steady glory farming', rateLabel: 'Balanced' },
  { id: 'glory-rush', name: 'Glory Rush', description: 'Maximum glory push', rateLabel: 'Fast' },
  { id: 'guild-wars', name: 'Guild Wars', description: 'Guild war focused', rateLabel: 'War' },
];
export const RECENT_CLAN_IDS: string[] = [];
export const INITIAL_COUPONS: CouponItem[] = [];
export const COUPON_CATALOG: CouponItem[] = [];
export const formatNumber = (n: number) => new Intl.NumberFormat().format(n || 0);
export const formatDateTime = (ts: number) => new Date(ts).toLocaleString();
