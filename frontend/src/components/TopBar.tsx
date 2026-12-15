import { Coins } from 'lucide-react';
import { motion } from 'motion/react';
import type { TabKey } from '../types/guild';
import { PremiumLogo } from './PremiumLogo';

interface TopBarProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  credits: number;
}

const NAV_ITEMS: { key: TabKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'coupons', label: 'Coupons' },
  { key: 'history', label: 'History' },
  { key: 'account', label: 'Account' },
];

export function TopBar({
  activeTab,
  onSelectTab,
  credits,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-[52px] md:h-16 bg-transparent border-b border-[#F7DB8C]/25 pt-safe">
      <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Premium 3D Brand Crest & Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-[#E5BA58] rounded-xl active:scale-[0.98] transition-transform duration-150"
        >
          <PremiumLogo size="sm" showWordmark />
        </button>

        {/* Zone 2: Desktop single-line nav links with 3D indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectTab(item.key)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-3d-gold'
                    : 'text-[#E8C87E] hover:text-[#FFFFFF] text-3d-emboss'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="desktop-nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F7DB8C] to-[#C89B3C] rounded-full shadow-[0_2px_8px_rgba(229,186,88,0.5)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 3D Glass Credit Balance (routes to Coupons for bonus credits) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('coupons')}
            title="View bonus vouchers"
            className="btn-3d-glass min-h-[40px] md:min-h-[42px] px-3.5 py-1.5 rounded-xl flex items-center gap-2 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0"
          >
            <Coins className="w-4 h-4 text-[#FFC02E] shrink-0" />
            <span className="font-[var(--font-mono)] tabular-nums font-bold text-3d-gold">
              {credits}
            </span>
            <span className="text-[#E8C87E] text-xs font-semibold hidden sm:inline text-3d-emboss">
              credits
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
