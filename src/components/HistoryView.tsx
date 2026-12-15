import { useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import type { ActivityRecord } from '../types/guild';
import { Tilt3DCard } from './Tilt3DCard';

interface HistoryViewProps {
  records: ActivityRecord[];
  reducedMotion: boolean;
}

type FilterKey = 'all' | 'launch' | 'coupon';

export function HistoryView({ records, reducedMotion }: HistoryViewProps) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return records;
    return records.filter((r) => r.type === filter);
  }, [records, filter]);

  const formatTime = (ts: number) => {
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return `${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return new Date(ts).toLocaleDateString();
  };

  return (
    <Tilt3DCard reducedMotion={reducedMotion}>
      <section className="glass-3d-card rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-[var(--font-display)] text-xl font-bold text-3d-silver">
              Activity History
            </h1>
            <p className="text-xs text-[#E8C87E] mt-1 text-3d-emboss">
              Credit ledger for guild launches and redeemed coupons.
            </p>
          </div>

          {/* 3D Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="History category filter"
            className="glass-3d-inset inline-flex items-center gap-1 p-1 rounded-xl self-start"
          >
            {(
              [
                { key: 'all', label: 'All' },
                { key: 'launch', label: 'Launches' },
                { key: 'coupon', label: 'Coupons' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`relative min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#FFFFFF]'
                      : 'text-[#E8C87E] hover:text-[#FFFFFF]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="history-filter-3d"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="tile-3d-active absolute inset-0 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-6 pt-6 border-t border-[#F7DB8C]/20 text-center py-8">
            <div className="glass-3d-inset w-11 h-11 rounded-2xl flex items-center justify-center mx-auto text-[#E8C87E]">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-[#FFFFFF] mt-3">
              No matching activity yet
            </p>
            <p className="text-xs text-[#E8C87E] mt-1">
              Launches and redeemed vouchers appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-[#F7DB8C]/15 border-t border-[#F7DB8C]/20">
            {filtered.map((item) => {
              const positive = item.deltaCredits >= 0;
              return (
                <div
                  key={item.id}
                  className="py-3.5 first:pt-4 last:pb-1 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`tile-3d w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        positive ? 'text-[#22D89A]' : 'text-[#FFC02E]'
                      }`}
                    >
                      {positive ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#FFFFFF] truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#E8C87E] mt-0.5 truncate">
                        {item.detail} · {formatTime(item.timestamp)}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`font-[var(--font-mono)] tabular-nums text-sm font-semibold whitespace-nowrap shrink-0 ${
                      positive ? 'text-[#22D89A]' : 'text-[#FFC02E]'
                    }`}
                  >
                    {positive ? `+${item.deltaCredits}` : item.deltaCredits} cr
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </Tilt3DCard>
  );
}
