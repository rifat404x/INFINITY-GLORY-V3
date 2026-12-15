import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AccountView } from './components/AccountView';
import { BottomNav } from './components/BottomNav';
import { CouponsView } from './components/CouponsView';
import { HistoryView } from './components/HistoryView';
import { LaunchWizard } from './components/LaunchWizard';
import { MyGuildsPanel } from './components/MyGuildsPanel';
import { TelegramChannelCard } from './components/TelegramChannelCard';
import { ThreeDBackdrop } from './components/ThreeDBackdrop';
import { TopBar } from './components/TopBar';
import { INITIAL_COUPONS } from './data/catalog';
import type {
  ActivityRecord,
  AndroidPrefs,
  CouponItem,
  GuildInstance,
  RegionOption,
  SquadOption,
  TabKey,
} from './types/guild';

const STORAGE_KEY = 'jxe_glory_android_v2';

interface PersistedState {
  credits: number;
  guilds: GuildInstance[];
  history: ActivityRecord[];
  coupons: CouponItem[];
  prefs: AndroidPrefs;
}

const DEFAULT_PREFS: AndroidPrefs = {
  amoledBlack: false,
  compactDensity: false,
  autoRefresh: true,
  reducedMotion: false,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        credits: typeof parsed.credits === 'number' ? parsed.credits : 20,
        guilds: Array.isArray(parsed.guilds) ? parsed.guilds : [],
        history: Array.isArray(parsed.history)
          ? parsed.history.filter(
              (item) => item.type === 'launch' || item.type === 'coupon'
            )
          : [],
        coupons: Array.isArray(parsed.coupons) ? parsed.coupons : INITIAL_COUPONS,
        prefs: { ...DEFAULT_PREFS, ...(parsed.prefs ?? {}) },
      };
    }
  } catch {
    // Fallback to clean default state
  }

  return {
    credits: 20,
    guilds: [],
    history: [
      {
        id: 'init-bonus',
        type: 'coupon',
        title: 'Pro Starter Balance',
        detail: '™Infinity🪐 Android Workspace',
        deltaCredits: 20,
        timestamp: Date.now() - 60000,
      },
    ],
    coupons: INITIAL_COUPONS,
    prefs: DEFAULT_PREFS,
  };
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [lastSyncedAt, setLastSyncedAt] = useState<number>(Date.now());
  const [nowTick, setNowTick] = useState<number>(Date.now());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-amoled',
      state.prefs.amoledBlack ? 'true' : 'false'
    );
    document.documentElement.setAttribute(
      'data-reduced-motion',
      state.prefs.reducedMotion ? 'true' : 'false'
    );
  }, [state.prefs.amoledBlack, state.prefs.reducedMotion]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowTick(Date.now());
      if (!state.prefs.autoRefresh) return;
      setState((prev) => {
        const hasRunning = prev.guilds.some((g) => g.status === 'Running');
        if (!hasRunning) return prev;
        return {
          ...prev,
          guilds: prev.guilds.map((g) => {
            if (g.status !== 'Running') return g;
            const stepGain = g.bots * 1.4;
            const nextProgress = Math.min(100, g.progress + stepGain);
            const nextGlory = g.gloryEarned + g.bots * 45;
            return {
              ...g,
              progress: nextProgress,
              gloryEarned: nextGlory,
              status: nextProgress >= 100 ? 'Completed' : 'Running',
            };
          }),
        };
      });
    }, 2000);
    return () => window.clearInterval(timer);
  }, [state.prefs.autoRefresh]);

  const lastSyncedLabel = useMemo(() => {
    const sec = Math.max(0, Math.floor((nowTick - lastSyncedAt) / 1000));
    if (sec < 3) return 'just now';
    if (sec < 60) return `${sec}s ago`;
    return `${Math.floor(sec / 60)}m ago`;
  }, [nowTick, lastSyncedAt]);

  const runningCount = useMemo(
    () => state.guilds.filter((g) => g.status === 'Running').length,
    [state.guilds]
  );

  const handleLaunchGuild = (payload: {
    clanId: string;
    region: RegionOption;
    squad: SquadOption;
    strategyName: string;
    autoRotate: boolean;
  }) => {
    const newGuild: GuildInstance = {
      id: `guild-${Date.now()}`,
      clanId: payload.clanId,
      regionCode: payload.region.code,
      regionName: payload.region.name,
      bots: payload.squad.bots,
      strategyName: payload.strategyName,
      autoRotate: payload.autoRotate,
      creditsSpent: payload.squad.credits,
      status: 'Running',
      progress: 8,
      gloryEarned: payload.squad.bots * 60,
      launchedAt: Date.now(),
    };

    setState((prev) => ({
      ...prev,
      credits: Math.max(0, prev.credits - payload.squad.credits),
      guilds: [newGuild, ...prev.guilds],
      history: [
        {
          id: `launch-${Date.now()}`,
          type: 'launch',
          title: `Launched Guild #${payload.clanId}`,
          detail: `${payload.region.code} · ${payload.squad.bots} Bots · ${payload.strategyName}`,
          deltaCredits: -payload.squad.credits,
          timestamp: Date.now(),
        },
        ...prev.history,
      ],
    }));
    setLastSyncedAt(Date.now());
  };

  const handleTogglePauseGuild = (id: string) => {
    setState((prev) => ({
      ...prev,
      guilds: prev.guilds.map((g) => {
        if (g.id !== id || g.status === 'Completed') return g;
        return {
          ...g,
          status: g.status === 'Running' ? 'Paused' : 'Running',
        };
      }),
    }));
  };

  const handleRemoveGuild = (id: string) => {
    setState((prev) => ({
      ...prev,
      guilds: prev.guilds.filter((g) => g.id !== id),
    }));
  };

  const handleManualRefresh = () => {
    setLastSyncedAt(Date.now());
    setNowTick(Date.now());
    setState((prev) => ({
      ...prev,
      guilds: prev.guilds.map((g) => {
        if (g.status !== 'Running') return g;
        const nextProgress = Math.min(100, g.progress + g.bots * 2);
        return {
          ...g,
          progress: nextProgress,
          gloryEarned: g.gloryEarned + g.bots * 50,
          status: nextProgress >= 100 ? 'Completed' : 'Running',
        };
      }),
    }));
  };

  const handleClaimCoupon = (code: string) => {
    const existing = state.coupons.find((c) => c.code === code);
    if (!existing) {
      return {
        ok: false,
        message: `Code "${code}" not recognized. Try GLORY10, ANDROID20, or INFINITY50.`,
      };
    }
    if (existing.claimed) {
      return {
        ok: false,
        message: `Voucher ${code} has already been claimed on this account.`,
      };
    }

    setState((prev) => ({
      ...prev,
      credits: prev.credits + existing.rewardCredits,
      coupons: prev.coupons.map((c) =>
        c.code === code ? { ...c, claimed: true } : c
      ),
      history: [
        {
          id: `coupon-${Date.now()}`,
          type: 'coupon',
          title: `Redeemed ${existing.code}`,
          detail: existing.title,
          deltaCredits: existing.rewardCredits,
          timestamp: Date.now(),
        },
        ...prev.history,
      ],
    }));

    return {
      ok: true,
      message: `Added +${existing.rewardCredits} bonus credits from ${existing.code}.`,
    };
  };

  const handleResetSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      credits: 20,
      guilds: [],
      history: [
        {
          id: `reset-${Date.now()}`,
          type: 'coupon',
          title: 'Session Reset',
          detail: 'Restored 20 starting credits',
          deltaCredits: 20,
          timestamp: Date.now(),
        },
      ],
      coupons: INITIAL_COUPONS,
      prefs: DEFAULT_PREFS,
    });
    setLastSyncedAt(Date.now());
  };

  const mainPaddingY = state.prefs.compactDensity ? 'py-4' : 'py-5 md:py-8';

  return (
    <MotionConfig reducedMotion={state.prefs.reducedMotion ? 'always' : 'user'}>
      <div className="relative min-h-[100dvh] flex flex-col bg-[var(--bg-canvas)] text-[#F4F3EF] overflow-x-clip">
        {/* Live 3D Spatial Wireframe & Horizon Grid Backdrop */}
        <ThreeDBackdrop
          amoled={state.prefs.amoledBlack}
          reducedMotion={state.prefs.reducedMotion}
        />

        <TopBar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          credits={state.credits}
        />

        <main
          className={`relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 ${mainPaddingY} pb-24 md:pb-12`}
        >
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="tab-home"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                {/* Top Telegram Channel Card for Credits */}
                <TelegramChannelCard
                  compact={state.prefs.compactDensity}
                  prefs={state.prefs}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* Primary 3D Glass Focal Column */}
                  <div className="lg:col-span-7 space-y-5">
                    <LaunchWizard
                      credits={state.credits}
                      compact={state.prefs.compactDensity}
                      reducedMotion={state.prefs.reducedMotion}
                      onGoToCoupons={() => setActiveTab('coupons')}
                      onLaunch={handleLaunchGuild}
                    />
                  </div>

                  {/* Secondary 3D Glass Column: My Guilds */}
                  <div className="lg:col-span-5 space-y-5">
                    <MyGuildsPanel
                      guilds={state.guilds}
                      lastSyncedLabel={lastSyncedLabel}
                      compact={state.prefs.compactDensity}
                      reducedMotion={state.prefs.reducedMotion}
                      onRefresh={handleManualRefresh}
                      onTogglePause={handleTogglePauseGuild}
                      onRemove={handleRemoveGuild}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'coupons' && (
              <motion.div
                key="tab-coupons"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <CouponsView
                  coupons={state.coupons}
                  reducedMotion={state.prefs.reducedMotion}
                  onClaimCoupon={handleClaimCoupon}
                />
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="tab-history"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <HistoryView
                  records={state.history}
                  reducedMotion={state.prefs.reducedMotion}
                />
              </motion.div>
            )}

            {activeTab === 'account' && (
              <motion.div
                key="tab-account"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <AccountView
                  credits={state.credits}
                  guildCount={state.guilds.length}
                  couponsClaimed={state.coupons.filter((c) => c.claimed).length}
                  prefs={state.prefs}
                  onUpdatePrefs={(prefs) =>
                    setState((prev) => ({ ...prev, prefs }))
                  }
                  onGoToCoupons={() => setActiveTab('coupons')}
                  onResetSession={handleResetSession}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <BottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          runningCount={runningCount}
        />
      </div>
    </MotionConfig>
  );
}
