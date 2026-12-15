import { Clock, Home, Ticket, UserCog } from 'lucide-react';
import { motion } from 'motion/react';
import type { TabKey } from '../types/guild';

interface BottomNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  runningCount: number;
}

const TABS: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: 'home', label: 'Home', icon: Home },
  { key: 'coupons', label: 'Coupons', icon: Ticket },
  { key: 'history', label: 'History', icon: Clock },
  { key: 'account', label: 'Account', icon: UserCog },
];

export function BottomNav({
  activeTab,
  onSelectTab,
  runningCount,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-2.5 left-3 right-3 z-40 glass-3d-dock rounded-2xl pb-safe"
    >
      <div className="grid grid-cols-4 h-[58px] px-1.5 items-center gap-1 max-w-lg mx-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectTab(tab.key)}
              className={`relative flex flex-col items-center justify-center min-h-[46px] rounded-xl px-1 transition-colors duration-150 active:scale-[0.94] ${
                active ? 'text-[#FFC02E]' : 'text-[#E8C87E] hover:text-[#FFFFFF]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-tab-3d-tile"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  aria-hidden="true"
                  className="tile-3d-active absolute inset-0 rounded-xl"
                />
              )}
              <div className="relative z-10 flex items-center justify-center">
                <Icon
                  className="w-[19px] h-[19px]"
                  strokeWidth={active ? 2.35 : 1.9}
                />
                {tab.key === 'home' && runningCount > 0 && (
                  <span className="ml-1 text-[10px] font-[var(--font-mono)] font-bold tabular-nums text-[#22D89A]">
                    {runningCount}
                  </span>
                )}
              </div>
              <span className="relative z-10 text-[10.5px] font-semibold tracking-tight mt-0.5 whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
