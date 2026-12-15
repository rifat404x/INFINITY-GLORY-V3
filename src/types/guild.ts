export type TabKey = 'home' | 'coupons' | 'history' | 'account';

export type GuildStatus = 'Running' | 'Paused' | 'Completed';

export type BotStrategyId = 'glory-rush' | 'guild-wars' | 'balanced-farm';

export interface RegionOption {
  code: string;
  name: string;
  serverZone: string;
  pingMs: number;
}

export interface SquadOption {
  bots: 1 | 2 | 4 | 8;
  title: string;
  subtitle: string;
  credits: number;
  note: string;
}

export interface BotStrategy {
  id: BotStrategyId;
  name: string;
  description: string;
  rateLabel: string;
}

export interface GuildInstance {
  id: string;
  clanId: string;
  regionCode: string;
  regionName: string;
  bots: 1 | 2 | 4 | 8;
  strategyName: string;
  autoRotate: boolean;
  creditsSpent: number;
  status: GuildStatus;
  progress: number;
  gloryEarned: number;
  launchedAt: number;
}

export interface ActivityRecord {
  id: string;
  type: 'launch' | 'coupon';
  title: string;
  detail: string;
  deltaCredits: number;
  timestamp: number;
}

export interface CouponItem {
  code: string;
  title: string;
  description: string;
  rewardCredits: number;
  claimed: boolean;
}

export interface AndroidPrefs {
  amoledBlack: boolean;
  compactDensity: boolean;
  autoRefresh: boolean;
  reducedMotion: boolean;
}
