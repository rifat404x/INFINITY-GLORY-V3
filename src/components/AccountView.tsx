import { useState } from 'react';
import { RotateCcw, Smartphone, Ticket } from 'lucide-react';
import type { AndroidPrefs } from '../types/guild';
import { PremiumLogo } from './PremiumLogo';
import { TelegramChannelCard } from './TelegramChannelCard';
import { Tilt3DCard } from './Tilt3DCard';

interface AccountViewProps {
  credits: number;
  guildCount: number;
  couponsClaimed: number;
  prefs: AndroidPrefs;
  onUpdatePrefs: (next: AndroidPrefs) => void;
  onGoToCoupons: () => void;
  onResetSession: () => void;
}

export function AccountView({
  credits,
  guildCount,
  couponsClaimed,
  prefs,
  onUpdatePrefs,
  onGoToCoupons,
  onResetSession,
}: AccountViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const togglePref = (key: keyof AndroidPrefs) => {
    onUpdatePrefs({ ...prefs, [key]: !prefs[key] });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Profile & Account Summary */}
        <Tilt3DCard
          reducedMotion={prefs.reducedMotion}
          className="lg:col-span-5"
        >
          <section className="glass-3d-card rounded-2xl p-5">
            <div className="flex items-center gap-4">
              <PremiumLogo size="lg" showWordmark={false} />
              <div className="min-w-0">
                <h1 className="font-[var(--font-display)] text-xl font-bold text-3d-silver truncate">
                  ™Infinity🪐 Commander
                </h1>
                <p className="text-xs text-[#E8C87E] mt-0.5 text-3d-emboss">
                  Pro Membership · Android 3D Glass Edition
                </p>
              </div>
            </div>

            {/* 3D Recessed Summary Grid */}
            <div className="glass-3d-inset mt-5 rounded-xl p-3.5 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="font-[var(--font-mono)] tabular-nums text-xl font-bold text-3d-gold">
                  {credits}
                </div>
                <div className="text-xs text-[#E8C87E] mt-0.5">Credits</div>
              </div>
              <div>
                <div className="font-[var(--font-mono)] tabular-nums text-xl font-bold text-3d-silver">
                  {guildCount}
                </div>
                <div className="text-xs text-[#E8C87E] mt-0.5">Guilds</div>
              </div>
              <div>
                <div className="font-[var(--font-mono)] tabular-nums text-xl font-bold text-3d-silver">
                  {couponsClaimed}
                </div>
                <div className="text-xs text-[#E8C87E] mt-0.5">Vouchers</div>
              </div>
            </div>

            <button
              type="button"
              onClick={onGoToCoupons}
              className="btn-3d-gold mt-5 w-full min-h-[48px] px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              <span>Claim Bonus Vouchers</span>
            </button>
          </section>
        </Tilt3DCard>

        {/* Android Display & Ergonomic Settings */}
        <Tilt3DCard
          reducedMotion={prefs.reducedMotion}
          delay={0.05}
          className="lg:col-span-7"
        >
          <section className="glass-3d-card rounded-2xl p-5">
            <div className="flex items-center gap-2.5">
              <Smartphone className="w-4 h-4 text-[#FFC02E]" />
              <h2 className="font-[var(--font-display)] text-lg font-bold text-3d-silver">
                Android Display & Ergonomics
              </h2>
            </div>

            <div className="mt-4 divide-y divide-[#F7DB8C]/15 border-t border-[#F7DB8C]/20">
              {(
                [
                  {
                    key: 'amoledBlack',
                    title: 'AMOLED Pitch Black',
                    desc: 'True #000000 canvas to reduce OLED battery draw on Android.',
                  },
                  {
                    key: 'compactDensity',
                    title: 'Compact Screen Spacing',
                    desc: 'Tighter card padding tailored for 360px–390px compact phones.',
                  },
                  {
                    key: 'autoRefresh',
                    title: 'Auto-Sync Active Guilds',
                    desc: 'Stream progress and glory increments every 2 seconds.',
                  },
                  {
                    key: 'reducedMotion',
                    title: 'Minimize 3D Motion',
                    desc: 'Pause 3D spatial tilt and backdrop animation for battery saving.',
                  },
                ] as const
              ).map((item) => {
                const enabled = prefs[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => togglePref(item.key)}
                    className="w-full min-h-[60px] py-3.5 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#FFFFFF]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#E8C87E] mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                    <span
                      className={`w-12 h-6 rounded-full p-0.5 transition-colors shrink-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)] ${
                        enabled
                          ? 'bg-gradient-to-b from-[#E5BA58] to-[#B68324]'
                          : 'bg-black/50 border border-[#F7DB8C]/20'
                      }`}
                    >
                      <span
                        className={`switch-3d-knob block w-5 h-5 rounded-full transition-transform duration-150 ${
                          enabled ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-[#F7DB8C]/20 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="text-sm font-medium text-[#FFFFFF]">
                  Reset Local Session
                </div>
                <div className="text-xs text-[#E8C87E]">
                  Restore 20 starting credits and clear deployed guilds.
                </div>
              </div>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="btn-3d-glass min-h-[44px] px-4 py-2 rounded-xl text-xs font-medium text-[#FCA5A5] flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Data</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="btn-3d-glass min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium text-[#FFFFFF]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetSession();
                      setConfirmReset(false);
                    }}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F87171]/15 border border-[#F87171]/40 text-xs font-semibold text-[#FCA5A5]"
                  >
                    Confirm Reset
                  </button>
                </div>
              )}
            </div>
          </section>
        </Tilt3DCard>
      </div>

      {/* Official Telegram Channel Card */}
      <TelegramChannelCard compact={prefs.compactDensity} prefs={prefs} />
    </div>
  );
}
