interface PremiumLogoProps {
  size?: 'sm' | 'lg';
  showWordmark?: boolean;
}

const BRANDING_IMAGE_SRC = '/assets/aistudio/IMG_20261215_023655_532_2872c1d9.jpg';

export function PremiumLogo({
  size = 'sm',
  showWordmark = true,
}: PremiumLogoProps) {
  const frameSize = size === 'lg' ? 'w-14 h-14 rounded-2xl' : 'w-9 h-9 rounded-xl';

  return (
    <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {/* 3D Metallic Gold & Cosmic Frame with Custom Branding Image */}
      <div
        className={`relative ${frameSize} p-[1.5px] bg-gradient-to-br from-[#F7DB8C] via-[#FFE38E] to-[#C89B3C] shadow-[0_6px_18px_-4px_rgba(229,186,88,0.45)] shrink-0 overflow-hidden`}
      >
        <div className="relative w-full h-full rounded-[inherit] overflow-hidden bg-[#121622] flex items-center justify-center">
          <img
            src={BRANDING_IMAGE_SRC}
            alt="™Infinity🪐"
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-center select-none"
          />

          {/* Animated Specular Glint */}
          <span
            aria-hidden="true"
            className="logo-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </div>
      </div>

      {showWordmark && (
        <span className="font-[var(--font-display)] text-lg md:text-xl font-bold tracking-tight flex items-center gap-0.5">
          <span className="text-xs font-semibold text-3d-gold -mt-2">™</span>
          <span className="text-3d-silver">Infinity</span>
          <span className="ml-0.5 text-base md:text-lg leading-none" aria-hidden="true">
            🪐
          </span>
        </span>
      )}
    </div>
  );
}
