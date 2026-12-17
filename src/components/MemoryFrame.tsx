import { useState } from 'react';
import { Camera } from 'lucide-react';

interface MemoryFrameProps {
  image: string;
  caption: string;
  subtitle?: string;
  aspectClass?: string;
  variant?: 'rounded' | 'arch' | 'story';
  onClick?: () => void;
}

export function MemoryFrame({
  image,
  caption,
  subtitle,
  aspectClass = 'aspect-[4/3]',
  variant = 'rounded',
  onClick,
}: MemoryFrameProps) {
  const [imgError, setImgError] = useState(false);

  if (variant === 'story') {
    const storyFrame = (
      <div
        className={`group relative w-full max-w-[300px] sm:max-w-[330px] mx-auto rounded-2xl overflow-hidden bg-midnight border border-gold/35 candle-card-shadow transition-all duration-300 ${
          onClick ? 'cursor-pointer hover:border-gold/70 hover:candle-card-shadow-hover' : ''
        }`}
      >
        {!imgError ? (
          <img
            src={image}
            alt={caption}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-auto max-h-[68vh] object-contain mx-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        ) : (
          <div className="w-full aspect-[9/16] flex flex-col items-center justify-center gap-2 px-4 text-center bg-gradient-to-br from-velvet-light via-velvet to-midnight text-champagne">
            <Camera className="w-7 h-7 text-gold/70" aria-hidden="true" />
            <span className="font-editorial italic text-lg text-pearl/90">{caption}</span>
          </div>
        )}
      </div>
    );

    if (onClick) {
      return (
        <button
          type="button"
          onClick={onClick}
          className="w-full block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-midnight rounded-2xl"
          aria-label={`Προβολή φωτογραφίας: ${caption}`}
        >
          {storyFrame}
        </button>
      );
    }

    return storyFrame;
  }

  const shapeClass = variant === 'arch' ? 'rounded-t-full rounded-b-2xl' : 'rounded-2xl';

  const frame = (
    <div
      className={`group relative w-full ${aspectClass} ${shapeClass} overflow-hidden bg-velvet border border-gold/30 candle-card-shadow transition-all duration-300 ${
        onClick ? 'cursor-pointer hover:border-gold/65 hover:candle-card-shadow-hover' : ''
      }`}
    >
      {!imgError ? (
        <img
          src={image}
          alt={caption}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center bg-gradient-to-br from-velvet-light via-velvet to-midnight text-champagne">
          <Camera className="w-7 h-7 text-gold/70" aria-hidden="true" />
          <span className="font-editorial italic text-lg text-pearl/90">{caption}</span>
        </div>
      )}

      {/* Subtle golden inner hairline */}
      <div
        className={`pointer-events-none absolute inset-2 ${
          variant === 'arch' ? 'rounded-t-full rounded-b-xl' : 'rounded-xl'
        } border border-gold/20`}
        aria-hidden="true"
      />

      {/* Measured contrast scrim for caption legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/92 via-midnight/45 to-transparent pt-16 pb-5 px-6 text-center">
        <p className="font-editorial italic text-xl sm:text-2xl leading-snug text-pearl">
          {caption}
        </p>
        {subtitle && <p className="mt-1 text-xs text-champagne/90">{subtitle}</p>}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`text-left w-full block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-midnight ${shapeClass}`}
        aria-label={`Προβολή φωτογραφίας: ${caption}`}
      >
        {frame}
      </button>
    );
  }

  return frame;
}
