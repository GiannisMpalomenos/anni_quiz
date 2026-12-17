import { motion } from 'motion/react';

interface CandleIconProps {
  className?: string;
  delay?: number;
}

export function CandleIcon({ className = 'w-6 h-8', delay = 0 }: CandleIconProps) {
  return (
    <svg
      viewBox="0 0 44 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Warm outer ambient aura */}
      <motion.circle
        cx="22"
        cy="17"
        r="17"
        fill="url(#candleGlow)"
        animate={{ opacity: [0.65, 1, 0.72, 0.95, 0.65], scale: [0.95, 1.12, 0.98, 1.08, 0.95] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay }}
      />

      {/* Animated dancing candle flame */}
      <motion.g
        style={{ originX: '22px', originY: '24px' }}
        animate={{
          scaleY: [1, 1.12, 0.94, 1.08, 1],
          scaleX: [1, 0.93, 1.05, 0.96, 1],
          rotate: [-2.5, 2, -1.5, 2.5, -2.5],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        <path
          d="M22 5 C22 5 28 13 28 17.8 C28 21.2 25.3 23.8 22 23.8 C18.7 23.8 16 21.2 16 17.8 C16 13 22 5 22 5 Z"
          fill="#F7CF63"
        />
        <path
          d="M22 9.5 C22 9.5 25.2 14.3 25.2 17.6 C25.2 19.6 23.8 21.1 22 21.1 C20.2 21.1 18.8 19.6 18.8 17.6 C18.8 14.3 22 9.5 22 9.5 Z"
          fill="#FFF7DF"
        />
      </motion.g>

      {/* Wick */}
      <line x1="22" y1="23.8" x2="22" y2="27.5" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" />

      {/* Wax pillar with warm top rim light */}
      <rect x="14" y="27.5" width="16" height="27" rx="2.5" fill="#EFE2CB" fillOpacity="0.95" />
      <rect x="14" y="27.5" width="16" height="5.5" rx="1.5" fill="#FFF8EA" />
      <path d="M18 32 C18 35, 19.5 36.5, 19.5 39.5" stroke="#FFF9EE" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

      {/* Brass holder */}
      <path
        d="M9.5 55 H34.5 C34.5 57.5 32.3 59.5 29.6 59.5 H14.4 C11.7 59.5 9.5 57.5 9.5 55 Z"
        fill="url(#brassGold)"
      />
      <defs>
        <radialGradient
          id="candleGlow"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(22 17) rotate(90) scale(17)"
        >
          <stop stopColor="#FFE18D" stopOpacity="0.82" />
          <stop offset="0.55" stopColor="#D4AF37" stopOpacity="0.32" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassGold" x1="9.5" y1="55" x2="34.5" y2="59.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E7C86A" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A67E1E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface SparkleStarProps {
  className?: string;
}

export function SparkleStar({ className = 'w-4 h-4' }: SparkleStarProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 1.5 L14.1 9.9 L22.5 12 L14.1 14.1 L12 22.5 L9.9 14.1 L1.5 12 L9.9 9.9 Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface SparkleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftY: number;
  isStar: boolean;
}

const SPARKLES: SparkleSpec[] = [
  { id: 1, left: '7%', top: '76%', size: 15, duration: 4.8, delay: 0.1, driftY: -45, isStar: true },
  { id: 2, left: '14%', top: '24%', size: 12, duration: 5.4, delay: 0.9, driftY: -34, isStar: true },
  { id: 3, left: '21%', top: '62%', size: 6, duration: 6.2, delay: 1.5, driftY: -52, isStar: false },
  { id: 4, left: '26%', top: '16%', size: 16, duration: 5.1, delay: 0.4, driftY: -28, isStar: true },
  { id: 5, left: '33%', top: '82%', size: 7, duration: 6.8, delay: 1.2, driftY: -58, isStar: false },
  { id: 6, left: '39%', top: '34%', size: 10, duration: 4.6, delay: 2.3, driftY: -32, isStar: true },
  { id: 7, left: '47%', top: '12%', size: 14, duration: 5.7, delay: 0.7, driftY: -26, isStar: true },
  { id: 8, left: '53%', top: '85%', size: 6, duration: 7.0, delay: 1.8, driftY: -54, isStar: false },
  { id: 9, left: '61%', top: '26%', size: 11, duration: 4.9, delay: 2.1, driftY: -36, isStar: true },
  { id: 10, left: '69%', top: '72%', size: 15, duration: 5.3, delay: 0.3, driftY: -48, isStar: true },
  { id: 11, left: '76%', top: '19%', size: 13, duration: 5.8, delay: 1.4, driftY: -30, isStar: true },
  { id: 12, left: '84%', top: '54%', size: 6, duration: 6.4, delay: 2.6, driftY: -44, isStar: false },
  { id: 13, left: '91%', top: '31%', size: 16, duration: 4.7, delay: 0.6, driftY: -38, isStar: true },
  { id: 14, left: '88%', top: '80%', size: 12, duration: 5.5, delay: 1.9, driftY: -50, isStar: true },
  { id: 15, left: '12%', top: '48%', size: 5, duration: 6.1, delay: 2.9, driftY: -40, isStar: false },
  { id: 16, left: '44%', top: '74%', size: 10, duration: 5.0, delay: 1.1, driftY: -42, isStar: true },
  { id: 17, left: '58%', top: '42%', size: 5, duration: 6.6, delay: 0.5, driftY: -35, isStar: false },
  { id: 18, left: '79%', top: '40%', size: 11, duration: 4.5, delay: 2.2, driftY: -36, isStar: true },
];

interface CandleAmbientProps {
  intense?: boolean;
}

export function CandleAmbient({ intense = false }: CandleAmbientProps) {
  const visibleSparkles = intense ? SPARKLES : SPARKLES.slice(0, 8);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Warm candlelit ambient pools */}
      <motion.div
        animate={{
          opacity: intense ? [0.55, 0.92, 0.62, 0.98, 0.55] : [0.35, 0.6, 0.35],
          scale: [1, 1.08, 0.98, 1.06, 1],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-1/5 w-[34rem] h-[34rem] rounded-full bg-gold/11 blur-3xl"
      />
      <motion.div
        animate={{
          opacity: intense ? [0.45, 0.85, 0.52, 0.88, 0.45] : [0.3, 0.55, 0.3],
          scale: [1, 1.07, 0.97, 1.05, 1],
        }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        className="absolute -bottom-28 right-1/6 w-[36rem] h-[36rem] rounded-full bg-gold/10 blur-3xl"
      />

      {intense && (
        <>
          <motion.div
            animate={{ opacity: [0.35, 0.72, 0.42, 0.78, 0.35], scale: [0.96, 1.06, 0.98, 1.04, 0.96] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[52rem] h-[22rem] rounded-full bg-gold-bright/9 blur-3xl"
          />

          {/* Celestial golden orbit rings */}
          <motion.svg
            viewBox="0 0 800 800"
            fill="none"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[66rem] h-[66rem] opacity-25"
            animate={{ rotate: 360 }}
            transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="400"
              cy="400"
              r="315"
              stroke="url(#orbitGold)"
              strokeWidth="0.9"
              strokeDasharray="4 10"
            />
            <circle
              cx="400"
              cy="400"
              r="240"
              stroke="url(#orbitGold)"
              strokeWidth="0.6"
              strokeDasharray="1.5 12"
            />
            <defs>
              <linearGradient id="orbitGold" x1="0" y1="0" x2="800" y2="800" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F6D57A" stopOpacity="0.8" />
                <stop offset="0.5" stopColor="#D4AF37" stopOpacity="0.12" />
                <stop offset="1" stopColor="#F6D57A" stopOpacity="0.7" />
              </linearGradient>
            </defs>
          </motion.svg>
        </>
      )}

      {/* Twinkling 4-point golden sparkles & rising candle embers */}
      {visibleSparkles.map((s) => (
        <motion.div
          key={s.id}
          style={{ left: s.left, top: s.top }}
          className="absolute text-gold-bright"
          animate={{
            y: [0, s.driftY, 0],
            opacity: intense ? [0.15, 0.95, 0.25, 0.9, 0.15] : [0.08, 0.5, 0.08],
            scale: s.isStar ? [0.55, 1.3, 0.7, 1.2, 0.55] : [0.8, 1.35, 0.8],
            rotate: s.isStar ? [0, 35, -15, 45, 0] : 0,
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: s.delay,
          }}
        >
          {s.isStar ? (
            <div style={{ width: `${s.size}px`, height: `${s.size}px` }} className="drop-shadow-[0_0_8px_rgba(247,207,99,0.85)]">
              <SparkleStar className="w-full h-full" />
            </div>
          ) : (
            <div
              style={{ width: `${s.size}px`, height: `${s.size}px` }}
              className="rounded-full bg-gold-bright shadow-[0_0_12px_rgba(247,207,99,0.9)]"
            />
          )}
        </motion.div>
      ))}

      {/* Luminous candle clusters along the lower frame */}
      <div
        className={`flex items-end justify-between absolute bottom-4 sm:bottom-6 inset-x-4 sm:inset-x-10 transition-opacity duration-500 ${
          intense ? 'opacity-95' : 'opacity-45'
        }`}
      >
        {/* Left candle cluster with soft floor glow */}
        <div className="relative flex items-end gap-2 sm:gap-3">
          <motion.div
            animate={{ opacity: [0.45, 0.85, 0.5, 0.9, 0.45], scale: [0.95, 1.1, 0.95] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-4 bg-gold/20 rounded-full blur-2xl"
          />
          <CandleIcon className="relative w-8 h-12 sm:w-10 sm:h-14" delay={0} />
          <CandleIcon className="relative w-6 h-9 sm:w-8 sm:h-11" delay={0.7} />
          {intense && (
            <CandleIcon className="relative hidden sm:block w-5 h-8 opacity-90" delay={1.3} />
          )}
        </div>

        {/* Right candle cluster with soft floor glow */}
        <div className="relative flex items-end gap-2 sm:gap-3">
          {intense && (
            <motion.div
              animate={{ opacity: [0.45, 0.85, 0.5, 0.9, 0.45], scale: [0.95, 1.1, 0.95] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
              className="absolute -inset-4 bg-gold/20 rounded-full blur-2xl"
            />
          )}
          {intense && (
            <CandleIcon className="relative hidden sm:block w-5 h-8 opacity-90" delay={0.4} />
          )}
          <CandleIcon className="relative w-6 h-9 sm:w-8 sm:h-11" delay={1.1} />
          <CandleIcon className="relative w-8 h-12 sm:w-10 sm:h-14" delay={0.3} />
        </div>
      </div>
    </div>
  );
}
