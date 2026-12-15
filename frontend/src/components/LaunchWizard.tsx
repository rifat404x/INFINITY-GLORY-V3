import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardPaste,
  Globe,
  RefreshCw,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BOT_STRATEGIES,
  RECENT_CLAN_IDS,
  REGIONS,
  SQUAD_OPTIONS,
} from '../data/catalog';
import type { BotStrategyId, RegionOption, SquadOption } from '../types/guild';
import { BottomSheet } from './BottomSheet';
import { Tilt3DCard } from './Tilt3DCard';

interface LaunchWizardProps {
  credits: number;
  compact: boolean;
  reducedMotion: boolean;
  onGoToCoupons: () => void;
  onLaunch: (payload: {
    clanId: string;
    region: RegionOption;
    squad: SquadOption;
    strategyName: string;
    autoRotate: boolean;
  }) => void;
}

export function LaunchWizard({
  credits,
  compact,
  reducedMotion,
  onGoToCoupons,
  onLaunch,
}: LaunchWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRegion, setSelectedRegion] = useState<RegionOption>(REGIONS[0]);
  const [clanId, setClanId] = useState('');
  const [selectedSquad, setSelectedSquad] = useState<SquadOption>(SQUAD_OPTIONS[3]);
  const [strategyId, setStrategyId] = useState<BotStrategyId>('glory-rush');
  const [autoRotate, setAutoRotate] = useState(true);

  const [regionSheetOpen, setRegionSheetOpen] = useState(false);
  const [squadSheetOpen, setSquadSheetOpen] = useState(false);
  const [regionQuery, setRegionQuery] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [justLaunched, setJustLaunched] = useState(false);

  const cleanClanId = clanId.replace(/\D/g, '');
  const isClanValid = cleanClanId.length >= 6 && cleanClanId.length <= 14;
  const hasEnoughCredits = credits >= selectedSquad.credits;

  const selectedStrategy =
    BOT_STRATEGIES.find((s) => s.id === strategyId) ?? BOT_STRATEGIES[0];

  const filteredRegions = useMemo(() => {
    const q = regionQuery.trim().toLowerCase();
    if (!q) return REGIONS;
    return REGIONS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.serverZone.toLowerCase().includes(q)
    );
  }, [regionQuery]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const digits = text.replace(/\D/g, '').slice(0, 14);
      if (digits) {
        setClanId(digits);
        setErrorMsg(null);
      } else {
        setErrorMsg('Clipboard does not contain a numeric Clan ID.');
      }
    } catch {
      setErrorMsg('Clipboard access blocked. Enter Clan ID manually or tap a recent ID.');
    }
  };

  const triggerLaunch = () => {
    if (!isClanValid) {
      setErrorMsg('Enter a valid 6–14 digit Clan ID (e.g. 3101807266).');
      setStep(1);
      return;
    }
    if (!hasEnoughCredits) {
      setErrorMsg(
        `Insufficient credits. Need ${selectedSquad.credits} credits, available ${credits}.`
      );
      return;
    }

    onLaunch({
      clanId: cleanClanId,
      region: selectedRegion,
      squad: selectedSquad,
      strategyName: selectedStrategy.name,
      autoRotate,
    });

    setErrorMsg(null);
    setJustLaunched(true);
    setClanId('');
    setStep(1);
    window.setTimeout(() => setJustLaunched(false), 2200);
  };

  const stepPadding = compact ? 'p-4' : 'p-5 md:p-6';

  return (
    <Tilt3DCard reducedMotion={reducedMotion}>
      <section
        aria-labelledby="launch-heading"
        className={`glass-3d-card rounded-2xl ${stepPadding}`}
      >
        {/* Header Row */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1
              id="launch-heading"
              className="font-[var(--font-display)] text-xl md:text-2xl font-bold tracking-tight text-3d-silver"
            >
              Launch New Guild
            </h1>
            <p className="text-sm text-[#E8C87E] mt-1 leading-relaxed text-3d-emboss">
              Configure your server region, target clan ID, and parallel bot squad.
            </p>
          </div>
          <div className="tile-3d-active w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-[#FFC02E]" />
          </div>
        </div>

        {/* 3D Raised Interactive Step Switcher */}
        <div
          role="tablist"
          aria-label="Guild launch steps"
          className="glass-3d-inset mt-5 grid grid-cols-3 gap-1.5 p-1.5 rounded-xl"
        >
          {(
            [
              { id: 1, num: '01', label: 'Details' },
              { id: 2, num: '02', label: 'Bot Setup' },
              { id: 3, num: '03', label: 'Launch' },
            ] as const
          ).map((item) => {
            const active = step === item.id;
            const completed =
              (item.id === 1 && isClanValid && step > 1) ||
              (item.id === 2 && step > 2);
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setErrorMsg(null);
                  setStep(item.id);
                }}
                className={`relative min-h-[44px] px-2 py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-150 ${
                  active ? 'text-[#FFFFFF]' : 'text-[#E8C87E] hover:text-[#FFFFFF]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="wizard-step-3d"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="tile-3d-active absolute inset-0 rounded-lg"
                  />
                )}
                <span
                  className={`relative z-10 font-[var(--font-mono)] tabular-nums text-[11px] ${
                    active
                      ? 'text-[#FFC02E]'
                      : completed
                        ? 'text-[#6EE7B7]'
                        : 'text-[#D4A552]'
                  }`}
                >
                  {completed ? '✓' : item.num}
                </span>
                <span className="relative z-10 truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback Notice */}
        <AnimatePresence>
          {justLaunched && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              role="status"
              className="mt-4 px-4 py-3 rounded-xl bg-[#34D399]/18 border border-[#34D399]/40 flex items-center gap-2.5 text-sm text-[#6EE7B7]"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>Guild squad deployed and active in My Guilds.</span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              role="alert"
              className="mt-4 px-4 py-3 rounded-xl bg-[#F87171]/18 border border-[#F87171]/40 flex items-center justify-between gap-3 text-sm text-[#FCA5A5]"
            >
              <span>{errorMsg}</span>
              {!hasEnoughCredits && (
                <button
                  type="button"
                  onClick={onGoToCoupons}
                  className="text-xs font-semibold text-[#F7DB8C] underline underline-offset-2 shrink-0 min-h-[36px] px-2"
                >
                  Claim Coupons
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step Panels */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 space-y-5"
            >
              {/* Region Trigger */}
              <div>
                <label className="block text-xs font-medium text-[#E8C87E] mb-2">
                  Server Region
                </label>
                <button
                  type="button"
                  onClick={() => setRegionSheetOpen(true)}
                  className="glass-3d-inset w-full min-h-[56px] px-4 py-3 rounded-xl hover:border-[#FFC02E]/50 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition-all duration-150"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Globe className="w-4 h-4 text-[#FFC02E] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#FFFFFF] truncate">
                        {selectedRegion.code} · {selectedRegion.name}
                      </div>
                      <div className="text-xs text-[#E8C87E] truncate">
                        {selectedRegion.serverZone} ·{' '}
                        <span className="font-[var(--font-mono)] tabular-nums">
                          {selectedRegion.pingMs}ms
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#E8C87E] shrink-0" />
                </button>
              </div>

              {/* Clan ID Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="clan-id-input"
                    className="text-xs font-medium text-[#E8C87E]"
                  >
                    Clan ID
                  </label>
                  <button
                    type="button"
                    onClick={handlePaste}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFC02E] hover:text-[#FFF2C6] py-1 px-2 -mr-2 rounded-lg min-h-[36px]"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5" />
                    <span>Paste ID</span>
                  </button>
                </div>

                <div className="relative flex items-center">
                  <Users className="w-4 h-4 text-[#E8C87E] absolute left-4 pointer-events-none z-10" />
                  <input
                    id="clan-id-input"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={clanId}
                    onChange={(e) => {
                      const next = e.target.value.replace(/\D/g, '').slice(0, 14);
                      setClanId(next);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Enter guild ID (e.g. 3101807266)"
                    className="glass-3d-inset w-full min-h-[56px] pl-11 pr-4 py-3 rounded-xl focus:border-[#FFC02E] focus:outline-none text-sm font-[var(--font-mono)] tabular-nums text-[#FFFFFF] placeholder:font-[var(--font-sans)] placeholder:text-[#D4A552] transition-colors"
                  />
                </div>

                {/* Quick-fill recent IDs as 3D tiles */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#E8C87E]">Recent:</span>
                  {RECENT_CLAN_IDS.map((recent) => (
                    <button
                      key={recent}
                      type="button"
                      onClick={() => {
                        setClanId(recent);
                        setErrorMsg(null);
                      }}
                      className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-[var(--font-mono)] tabular-nums ${
                        cleanClanId === recent
                          ? 'tile-3d-active text-[#FFC02E]'
                          : 'tile-3d text-[#E8C87E] hover:text-[#FFFFFF]'
                      }`}
                    >
                      {recent}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Squad Preview + 3D Actions */}
              <div className="pt-4 border-t border-[#F7DB8C]/20 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#E8C87E]">
                  <span>
                    Squad:{' '}
                    <strong className="text-3d-silver font-semibold">{selectedSquad.title}</strong>
                  </span>
                  <span className="font-[var(--font-mono)] tabular-nums font-bold text-3d-gold">
                    Cost: {selectedSquad.credits} credits
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      setStep(2);
                    }}
                    className="btn-3d-glass min-h-[48px] px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>Configure Bot Setup</span>
                    <ArrowRight className="w-4 h-4 text-[#E8C87E]" />
                  </button>

                  <button
                    type="button"
                    onClick={triggerLaunch}
                    className="btn-3d-gold min-h-[48px] px-4 py-3 rounded-xl text-sm font-bold tracking-tight flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Launch Guild</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 space-y-5"
            >
              {/* 3D Squad Size Cards */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-[#E8C87E]">
                    Squad Size
                  </label>
                  <button
                    type="button"
                    onClick={() => setSquadSheetOpen(true)}
                    className="text-xs font-medium text-[#FFC02E] hover:underline py-1"
                  >
                    Compare tiers
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {SQUAD_OPTIONS.map((option) => {
                    const active = selectedSquad.bots === option.bots;
                    return (
                      <button
                        key={option.bots}
                        type="button"
                        onClick={() => setSelectedSquad(option)}
                        className={`min-h-[64px] p-3 rounded-xl text-left ${
                          active
                            ? 'tile-3d-active text-[#FFFFFF]'
                            : 'tile-3d text-[#E8C87E]'
                        }`}
                      >
                        <div className="font-[var(--font-display)] text-sm font-bold text-3d-silver">
                          {option.bots} {option.bots === 1 ? 'Bot' : 'Bots'}
                        </div>
                        <div className="font-[var(--font-mono)] text-xs font-bold tabular-nums text-3d-gold mt-0.5">
                          {option.credits} cr
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#E8C87E] mt-2">{selectedSquad.note}</p>
              </div>

              {/* 3D Strategy Picker */}
              <div>
                <label className="block text-xs font-medium text-[#E8C87E] mb-2">
                  Deployment Mode
                </label>
                <div className="glass-3d-inset divide-y divide-[#F7DB8C]/15 rounded-xl overflow-hidden">
                  {BOT_STRATEGIES.map((strategy) => {
                    const active = strategyId === strategy.id;
                    return (
                      <button
                        key={strategy.id}
                        type="button"
                        onClick={() => setStrategyId(strategy.id)}
                        className={`w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors ${
                          active ? 'bg-[#F7DB8C]/[0.08]' : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#FFFFFF]">
                            {strategy.name}{' '}
                            <span className="text-xs font-normal text-[#E8C87E]">
                              · {strategy.rateLabel}
                            </span>
                          </div>
                          <p className="text-xs text-[#E8C87E] mt-0.5 line-clamp-1">
                            {strategy.description}
                          </p>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            active
                              ? 'border-[#F7DB8C] bg-gradient-to-b from-[#F7DB8C] to-[#C89B3C] text-[#111214] shadow-[0_2px_6px_rgba(229,186,88,0.45)]'
                              : 'border-[#F7DB8C]/35'
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3D Auto-Rotate Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={autoRotate}
                onClick={() => setAutoRotate((v) => !v)}
                className="glass-3d-inset w-full min-h-[56px] px-4 py-3 rounded-xl flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <RefreshCw className="w-4 h-4 text-[#FFC02E] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#FFFFFF]">
                      Auto-rotate idle bots
                    </div>
                    <div className="text-xs text-[#E8C87E] truncate">
                      Reassign stalled squad slots automatically
                    </div>
                  </div>
                </div>
                <span
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors shrink-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)] ${
                    autoRotate
                      ? 'bg-gradient-to-b from-[#E5BA58] to-[#B68324]'
                      : 'bg-black/50 border border-white/10'
                  }`}
                >
                  <span
                    className={`switch-3d-knob block w-5 h-5 rounded-full transition-transform duration-150 ${
                      autoRotate ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>

              <div className="pt-3 border-t border-white/[0.1] flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-3d-glass min-h-[48px] px-4 py-3 rounded-xl text-sm font-medium"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-3d-gold flex-1 min-h-[48px] px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                >
                  <span>Review & Launch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 space-y-5"
            >
              <div className="glass-3d-inset divide-y divide-[#F7DB8C]/15 rounded-xl px-4">
                <div className="py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#E8C87E]">Region</span>
                  <span className="font-medium text-[#FFFFFF]">
                    {selectedRegion.code} · {selectedRegion.name}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#E8C87E]">Clan ID</span>
                  <span
                    className={`font-[var(--font-mono)] tabular-nums font-medium ${
                      isClanValid ? 'text-[#FFFFFF]' : 'text-[#FCA5A5]'
                    }`}
                  >
                    {cleanClanId || 'Not entered'}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#E8C87E]">Squad & Mode</span>
                  <span className="font-medium text-[#FFFFFF] text-right">
                    {selectedSquad.bots} Bots · {selectedStrategy.name}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#E8C87E]">Auto-Rotate</span>
                  <span className="font-medium text-[#FFFFFF]">
                    {autoRotate ? 'Enabled' : 'Manual'}
                  </span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#E8C87E]">
                    Deployment Cost
                  </span>
                  <span className="font-[var(--font-mono)] tabular-nums text-base font-extrabold text-3d-gold">
                    {selectedSquad.credits} credits
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-[#E8C87E]">
                <ShieldCheck className="w-4 h-4 text-[#FFC02E] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  {selectedSquad.note} Available balance after launch:{' '}
                  <span className="font-[var(--font-mono)] tabular-nums text-[#FFFFFF]">
                    {Math.max(0, credits - selectedSquad.credits)} credits
                  </span>
                  .
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-3d-glass min-h-[48px] px-4 py-3 rounded-xl text-sm font-medium"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={triggerLaunch}
                  className="btn-3d-gold flex-1 min-h-[48px] px-5 py-3 rounded-xl text-sm font-bold tracking-tight flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Launch Guild</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Android Region Selection Bottom Sheet */}
        <BottomSheet
          open={regionSheetOpen}
          onClose={() => setRegionSheetOpen(false)}
          title="Select Server Region"
          subtitle="Choose the closest relay for optimal squad latency"
        >
          <div className="mb-3">
            <input
              type="search"
              value={regionQuery}
              onChange={(e) => setRegionQuery(e.target.value)}
              placeholder="Search region or hub..."
              className="glass-3d-inset w-full min-h-[44px] px-3.5 py-2 rounded-xl text-sm text-[#FFFFFF] placeholder:text-[#D4A552] focus:border-[#FFC02E] focus:outline-none"
            />
          </div>
          <div className="divide-y divide-[#F7DB8C]/15">
            {filteredRegions.map((region) => {
              const active = selectedRegion.code === region.code;
              return (
                <button
                  key={region.code}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(region);
                    setRegionSheetOpen(false);
                    setRegionQuery('');
                  }}
                  className="w-full min-h-[56px] py-3 px-2 flex items-center justify-between gap-3 text-left hover:bg-[#F7DB8C]/[0.08] rounded-xl transition-colors"
                >
                  <div>
                    <div className="text-sm font-medium text-[#FFFFFF]">
                      {region.code} · {region.name}
                    </div>
                    <div className="text-xs text-[#E8C87E] mt-0.5">
                      {region.serverZone} ·{' '}
                      <span className="font-[var(--font-mono)] tabular-nums">
                        {region.pingMs}ms
                      </span>
                    </div>
                  </div>
                  {active && <Check className="w-4 h-4 text-[#FFC02E] shrink-0" />}
                </button>
              );
            })}
          </div>
        </BottomSheet>

        {/* Android Squad Tier Comparison Bottom Sheet */}
        <BottomSheet
          open={squadSheetOpen}
          onClose={() => setSquadSheetOpen(false)}
          title="Select Squad Size"
          subtitle="Scale parallel bot deployment to match your guild goals"
        >
          <div className="divide-y divide-[#F7DB8C]/15">
            {SQUAD_OPTIONS.map((option) => {
              const active = selectedSquad.bots === option.bots;
              return (
                <button
                  key={option.bots}
                  type="button"
                  onClick={() => {
                    setSelectedSquad(option);
                    setSquadSheetOpen(false);
                  }}
                  className="w-full min-h-[64px] py-3.5 px-2 flex items-center justify-between gap-4 text-left hover:bg-[#F7DB8C]/[0.08] rounded-xl transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#FFFFFF]">
                      {option.title}
                    </div>
                    <p className="text-xs text-[#E8C87E] mt-0.5">{option.note}</p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-[var(--font-mono)] tabular-nums text-xs font-semibold text-[#FFC02E]">
                      {option.credits} cr
                    </span>
                    {active && <Check className="w-4 h-4 text-[#FFC02E]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </BottomSheet>
      </section>
    </Tilt3DCard>
  );
}
