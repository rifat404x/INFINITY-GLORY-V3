import { useState } from 'react';

interface ThreeDBackdropProps {
  amoled: boolean;
  reducedMotion: boolean;
}

const ROYAL_SQUAD_BG_SRC = '/assets/aistudio/ff_images____adbc0393.jpg';

export function ThreeDBackdrop({ amoled }: ThreeDBackdropProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#16130E]"
    >
      {/* Fallback warm gold/espresso backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, #5A4728 0%, #241D14 55%, #110E0B 100%)',
        }}
      />

      {!imageFailed && (
        <img
          src={ROYAL_SQUAD_BG_SRC}
          alt=""
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
          onError={() => setImageFailed(true)}
          className={`w-full h-full object-cover object-[50%_32%] select-none transition-opacity duration-300 ${
            amoled
              ? 'opacity-70 contrast-[1.04]'
              : 'opacity-100 contrast-[1.03] saturate-[1.04]'
          }`}
        />
      )}

      {/* Light warm-dark scrim (zero blur) to preserve clear text contrast over bright marble/walls */}
      <div
        className={`absolute inset-0 ${
          amoled
            ? 'bg-gradient-to-b from-black/50 via-black/35 to-black/65'
            : 'bg-gradient-to-b from-black/30 via-black/15 to-black/40'
        }`}
      />
    </div>
  );
}
