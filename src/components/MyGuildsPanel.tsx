import { Pause, Play, RefreshCw, Shield, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GuildInstance } from '../types/guild';
import { Tilt3DCard } from './Tilt3DCard';

interface MyGuildsPanelProps {
  guilds: GuildInstance[];
  lastSyncedLabel: string;
  compact: boolean;
  reducedMotion: boolean;
  onRefresh: () => void;
  onTogglePause: (id: string) => void;
  onRemove: (id: string) => void;
}

export function MyGuildsPanel({
  guilds,
  lastSyncedLabel,
  compact,
  reducedMotion,
  onRefresh,
  onTogglePause,
  onRemove,
}: MyGuildsPanelProps) {
  const pad = compact ? 'p-4' : 'p-5';

  return (
    <Tilt3DCard reducedMotion={reducedMotion} delay={0.08}>
      <section
        aria-labelledby="my-guilds-heading"
        className={`glass-3d-card rounded-2xl ${pad}`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2.5">
              <h2
                id="my-guilds-heading"
                className="font-[var(--font-display)] text-lg font-bold text-3d-silver"
              >
                My Guilds
              </h2>
              <span className="font-[var(--font-mono)] tabular-nums text-xs font-semibold text-3d-gold">
                {guilds.length}
              </span>
            </div>
            <p className="text-xs text-[#E8C87E] mt-0.5">
              Synced {lastSyncedLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="btn-3d-glass min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium text-[#FFFFFF] flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>

        {guilds.length === 0 ? (
          <div className="mt-5 pt-5 border-t border-[#F7DB8C]/20 text-center py-6">
            <div className="glass-3d-inset w-12 h-12 rounded-2xl flex items-center justify-center mx-auto text-[#E8C87E]">
              <Shield className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-[#FFFFFF] mt-3">
              No active guilds deployed
            </p>
            <p className="text-xs text-[#E8C87E] mt-1 max-w-xs mx-auto leading-relaxed">
              Select a region, enter a Clan ID, and launch your first bot squad to track live glory progress here.
            </p>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-[#F7DB8C]/15 border-t border-[#F7DB8C]/20">
            <AnimatePresence initial={false}>
              {guilds.map((guild) => {
                const isRunning = guild.status === 'Running';
                const isCompleted = guild.status === 'Completed';
                return (
                  <motion.div
                    key={guild.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="py-4 first:pt-4 last:pb-1"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-[var(--font-mono)] tabular-nums text-sm font-semibold text-[#FFFFFF]">
                            #{guild.clanId}
                          </span>
                          <span className="text-xs text-[#E8C87E]">·</span>
                          <span
                            className={`text-xs font-medium ${
                              isCompleted
                                ? 'text-[#FFC02E]'
                                : isRunning
                                  ? 'text-[#22D89A]'
                                  : 'text-[#D4A552]'
                            }`}
                          >
                            {guild.status}
                          </span>
                        </div>

                        <div className="text-xs text-[#E8C87E] mt-1 flex flex-wrap items-center gap-x-1.5">
                          <span>{guild.regionCode}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {guild.bots} {guild.bots === 1 ? 'Bot' : 'Bots'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{guild.strategyName}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {!isCompleted && (
                          <button
                            type="button"
                            onClick={() => onTogglePause(guild.id)}
                            aria-label={isRunning ? 'Pause guild' : 'Resume guild'}
                            className="tile-3d min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl text-[#FFFFFF] hover:text-[#FFC02E]"
                          >
                            {isRunning ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4 text-[#22D89A]" />
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onRemove(guild.id)}
                          aria-label="Remove guild"
                          className="tile-3d min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl text-[#E8C87E] hover:text-[#FCA5A5]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* 3D Recessed Progress Bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-[var(--font-mono)] font-semibold tabular-nums text-3d-gold">
                          +{guild.gloryEarned.toLocaleString()} glory
                        </span>
                        <span className="font-[var(--font-mono)] tabular-nums text-3d-silver font-semibold">
                          {Math.round(guild.progress)}%
                        </span>
                      </div>
                      <div className="glass-3d-inset h-2 w-full rounded-full p-[1px] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${
                            isCompleted
                              ? 'bg-gradient-to-r from-[#F7DB8C] to-[#C89B3C]'
                              : isRunning
                                ? 'bg-gradient-to-r from-[#22D89A] to-[#10B981]'
                                : 'bg-[#6E7078]'
                          }`}
                          style={{ width: `${Math.min(100, guild.progress)}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>
    </Tilt3DCard>
  );
}
