import { useState } from 'react';
import { Check, Gift, Ticket } from 'lucide-react';
import type { CouponItem } from '../types/guild';
import { Tilt3DCard } from './Tilt3DCard';

interface CouponsViewProps {
  coupons: CouponItem[];
  reducedMotion: boolean;
  onClaimCoupon: (code: string) => Promise<{ ok: boolean; message: string }>;
}

export function CouponsView({
  coupons,
  reducedMotion,
  onClaimCoupon,
}: CouponsViewProps) {
  const [promoCode, setPromoCode] = useState('');
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (!cleaned) {
      setFeedback({ ok: false, message: 'Enter a promo code to redeem.' });
      return;
    }
    const result = await onClaimCoupon(cleaned);
    setFeedback(result);
    if (result.ok) {
      setPromoCode('');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Redeem Code Form */}
      <Tilt3DCard
        reducedMotion={reducedMotion}
        className="lg:col-span-5"
      >
        <section className="glass-3d-card rounded-2xl p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-[var(--font-display)] text-xl font-bold text-3d-silver">
                Redeem Coupon
              </h1>
              <p className="text-xs text-[#E8C87E] mt-1 text-3d-emboss">
                Apply a promo code to add instant bonus credits to your wallet.
              </p>
            </div>
            <div className="tile-3d-active w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
              <Ticket className="w-5 h-5 text-[#FFC02E]" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div>
              <label
                htmlFor="promo-input"
                className="block text-xs font-medium text-[#E8C87E] mb-1.5"
              >
                Voucher Code
              </label>
              <input
                id="promo-input"
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                placeholder="e.g. GLORY10"
                className="glass-3d-inset w-full min-h-[48px] px-4 py-2.5 rounded-xl focus:border-[#FFC02E] focus:outline-none font-[var(--font-mono)] text-sm tracking-wider text-[#FFFFFF] placeholder:font-[var(--font-sans)] placeholder:tracking-normal placeholder:text-[#D4A552]"
              />
            </div>

            <button
              type="submit"
              className="btn-3d-gold w-full min-h-[48px] px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
            >
              <Gift className="w-4 h-4" />
              <span>Redeem Code</span>
            </button>
          </form>

          {feedback && (
            <div
              role="status"
              className={`mt-4 px-4 py-3 rounded-xl border text-xs font-medium ${
                feedback.ok
                  ? 'bg-[#34D399]/18 border-[#34D399]/35 text-[#22D89A]'
                  : 'bg-[#F87171]/18 border-[#F87171]/35 text-[#FCA5A5]'
              }`}
            >
              {feedback.message}
            </div>
          )}
        </section>
      </Tilt3DCard>

      {/* Available Drops */}
      <Tilt3DCard
        reducedMotion={reducedMotion}
        delay={0.05}
        className="lg:col-span-7"
      >
        <section className="glass-3d-card rounded-2xl p-5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-[var(--font-display)] text-lg font-bold text-3d-silver">
              Available Vouchers
            </h2>
            <span className="font-[var(--font-mono)] tabular-nums text-xs font-semibold text-3d-gold">
              {coupons.filter((c) => !c.claimed).length} ready
            </span>
          </div>

          <div className="mt-4 divide-y divide-[#F7DB8C]/15 border-t border-[#F7DB8C]/20">
            {coupons.map((coupon) => (
              <div
                key={coupon.code}
                className="py-4 first:pt-4 last:pb-1 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-[var(--font-mono)] text-xs font-semibold text-[#FFC02E]">
                      {coupon.code}
                    </span>
                    <span className="text-xs text-[#E8C87E]">·</span>
                    <span className="text-sm font-medium text-[#FFFFFF]">
                      {coupon.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#E8C87E] mt-1">
                    {coupon.description}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={coupon.claimed}
                  onClick={() => {
                    const res = onClaimCoupon(coupon.code);
                    setFeedback(res);
                  }}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    coupon.claimed
                      ? 'glass-3d-inset text-[#D4A552] cursor-default'
                      : 'btn-3d-glass'
                  }`}
                >
                  {coupon.claimed ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#22D89A]" />
                      <span>Claimed</span>
                    </>
                  ) : (
                    <span className="font-[var(--font-mono)] font-bold tabular-nums text-3d-gold">
                      +{coupon.rewardCredits} cr
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </section>
      </Tilt3DCard>
    </div>
  );
}
