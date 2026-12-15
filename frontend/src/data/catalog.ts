import type { BotStrategy, CouponItem, RegionOption, SquadOption } from '../types/guild';
export const REGIONS: RegionOption[] = [
  { code: 'BD', name: 'Bangladesh', flag: 'BD', ping: '12ms' },
  { code: 'IND', name: 'India', flag: 'IND', ping: '18ms' },
  { code: 'ID', name: 'Indonesia', flag: 'ID', ping: '42ms' },
  { code: 'ME', name: 'Middle East', flag: 'ME', ping: '55ms' },
  { code: 'PK', name: 'Pakistan', flag: 'PK', ping: '28ms' },
  { code: 'VN', name: 'Vietnam', flag: 'VN', ping: '48ms' },
  { code: 'TH', name: 'Thailand', flag: 'TH', ping: '38ms' },
  { code: 'BR', name: 'Brazil', flag: 'BR', ping: '180ms' },
  { code: 'NA', name: 'North America', flag: 'NA', ping: '160ms' },
];
export const REGION_OPTIONS = REGIONS;
export const SQUAD_OPTIONS: SquadOption[] = [
  { bots: 1, credits: 1, label: 'Solo', tagline: '1 bot - 1 credit', popular: false },
  { bots: 2, credits: 2, label: 'Duo', tagline: '2 bots - 1 credit each', popular: false },
  { bots: 4, credits: 4, label: 'Full Squad', tagline: '4 bots - 1 credit each', popular: true },
];
export const BOT_STRATEGIES: BotStrategy[] = [
  { id: 'balanced', name: 'Balanced', description: 'Steady glory farming', iconName: 'Scale' },
  { id: 'aggressive', name: 'Aggressive', description: 'Maximum glory push', iconName: 'Flame' },
  { id: 'stealth', name: 'Stealth', description: 'Low-profile farming', iconName: 'EyeOff' },
];
export const RECENT_CLAN_IDS: string[] = [];
export const INITIAL_COUPONS: CouponItem[] = [];
export const COUPON_CATALOG: CouponItem[] = [];
export const formatNumber = (n: number) => new Intl.NumberFormat().format(n || 0);
export const formatDateTime = (ts: number) => new Date(ts).toLocaleString();
