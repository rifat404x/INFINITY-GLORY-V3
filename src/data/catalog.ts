import type {
  BotStrategy,
  CouponItem,
  RegionOption,
  SquadOption,
} from '../types/guild';

export const REGIONS: RegionOption[] = [
  { code: 'BD', name: 'Bangladesh', serverZone: 'Dhaka Edge Node', pingMs: 18 },
  { code: 'IND', name: 'India', serverZone: 'Mumbai Relay', pingMs: 29 },
  { code: 'SG', name: 'Singapore', serverZone: 'AP-South Hub', pingMs: 34 },
  { code: 'ID', name: 'Indonesia', serverZone: 'Jakarta Relay', pingMs: 41 },
  { code: 'BR', name: 'Brazil', serverZone: 'Sao Paulo Core', pingMs: 112 },
  { code: 'MENA', name: 'Middle East', serverZone: 'Dubai Edge', pingMs: 64 },
  { code: 'EU', name: 'Europe', serverZone: 'Frankfurt Central', pingMs: 96 },
  { code: 'NA', name: 'North America', serverZone: 'Virginia East', pingMs: 128 },
];

export const SQUAD_OPTIONS: SquadOption[] = [
  {
    bots: 1,
    title: '1 Bot · Solo Recon',
    subtitle: 'Lightweight daily check-in',
    credits: 1,
    note: 'Single dedicated bot maintains baseline guild activity.',
  },
  {
    bots: 2,
    title: '2 Bots · Tactical Duo',
    subtitle: 'Steady duo progression',
    credits: 2,
    note: 'Paired 2-bot unit coordinates sequential matches.',
  },
  {
    bots: 4,
    title: '4 Bots · Full Squad',
    subtitle: 'Recommended parallel unit',
    credits: 4,
    note: 'Isolated 4-bot squads run independently in parallel.',
  },
  {
    bots: 8,
    title: '8 Bots · Twin Squad',
    subtitle: 'Maximum guild push velocity',
    credits: 8,
    note: 'Dual 4-bot clusters accelerate tournament glory points.',
  },
];

export const BOT_STRATEGIES: BotStrategy[] = [
  {
    id: 'glory-rush',
    name: 'Glory Rush',
    description: 'High-tempo squad rotations optimized for peak daily guild glory.',
    rateLabel: 'Fast Cycle',
  },
  {
    id: 'guild-wars',
    name: 'Guild Wars',
    description: 'Balanced matchmaking timed around peak tournament windows.',
    rateLabel: 'Event Sync',
  },
  {
    id: 'balanced-farm',
    name: 'Balanced Farm',
    description: 'Low-footprint steady sessions across extended hours.',
    rateLabel: 'Endurance',
  },
];

export const INITIAL_COUPONS: CouponItem[] = [
  {
    code: 'GLORY10',
    title: 'Android Welcome Pack',
    description: 'Instant 10 bonus credits for new mobile sessions.',
    rewardCredits: 10,
    claimed: false,
  },
  {
    code: 'ANDROID20',
    title: 'Mobile Commander Drop',
    description: 'Claim 20 extra credits for multi-squad deployment.',
    rewardCredits: 20,
    claimed: false,
  },
  {
    code: 'INFINITY50',
    title: 'Pro Guild Surge',
    description: 'Unlock 50 bonus credits for tournament weeks.',
    rewardCredits: 50,
    claimed: false,
  },
];

export const RECENT_CLAN_IDS = ['3101807266', '3104921840', '3098841120'];
