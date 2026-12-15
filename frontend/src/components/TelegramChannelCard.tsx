import { useState } from 'react';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import type { AndroidPrefs } from '../types/guild';
import { Tilt3DCard } from './Tilt3DCard';

interface TelegramChannelCardProps {
  compact?: boolean;
  prefs?: AndroidPrefs;
}

const TG_CHANNEL_URL = 'https://t.me/tminfinityxpanel/tminfinityxpanel';
const TG_HANDLE = '@tminfinityxpanel';

export function TelegramChannelCard({
  compact = false,
  prefs,
}: TelegramChannelCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(TG_CHANNEL_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Tilt3DCard reducedMotion={prefs?.reducedMotion} delay={0.05}>
      <section
        aria-labelledby="tg-channel-heading"
        className={`glass-3d-card rounded-2xl ${compact ? 'p-4' : 'p-4 md:p-5'}`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="tile-3d w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-[#22B8FF]">
              <Send className="w-5 h-5 -translate-x-0.5 translate-y-0.5" />
            </div>
            <div className="min-w-0">
              <h2
                id="tg-channel-heading"
                className="font-[var(--font-display)] text-base md:text-lg font-bold text-3d-silver truncate"
              >
                Get Credits from Telegram
              </h2>
              <p className="text-xs font-medium text-[#E8C87E] mt-0.5 truncate text-3d-emboss">
                <span className="font-[var(--font-mono)] font-bold text-[#22B8FF]">
                  {TG_HANDLE}
                </span>{' '}
                · ক্রেডিট নিতে টেলিগ্রাম চ্যানেলে জয়েন করুন
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy Telegram channel link"
              className="btn-3d-glass min-h-[46px] min-w-[46px] px-3 rounded-xl flex items-center justify-center gap-1.5 text-xs font-medium whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#22D89A]" />
                  <span className="text-[#22D89A] font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#E8C87E]" />
                  <span className="hidden sm:inline font-semibold">Copy</span>
                </>
              )}
            </button>

            <a
              href={TG_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-tg flex-1 sm:flex-initial min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>Join TG Channel</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-85" />
            </a>
          </div>
        </div>
      </section>
    </Tilt3DCard>
  );
}
