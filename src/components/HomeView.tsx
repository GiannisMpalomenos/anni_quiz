import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../data/anniversaryData';
import { CandleIcon, SparkleStar } from './CandleAmbient';

interface HomeViewProps {
  onStartQuiz: () => void;
}

const HEADLINE_WORDS = ANNIVERSARY_CONFIG.heroHeadline.split(' ');

export function HomeView({ onStartQuiz }: HomeViewProps) {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden">
      {/* Glowing Candle Accent */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mb-3"
      >
        <CandleIcon className="w-8 h-11" />
      </motion.div>

      {/* Top animated golden filigree ornament with twinkling sparkles */}
      <div className="relative flex items-center justify-center mb-6">
        <motion.div
          animate={{ opacity: [0.25, 1, 0.35, 0.95, 0.25], scale: [0.7, 1.25, 0.8, 1.2, 0.7], rotate: [0, 30, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-6 top-1 text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.85)]"
        >
          <SparkleStar className="w-3.5 h-3.5" />
        </motion.div>

        <motion.svg
          viewBox="0 0 280 56"
          fill="none"
          className="w-56 sm:w-64 h-12 text-gold/85"
          aria-hidden="true"
        >
          <motion.path
            d="M20 28 C70 28, 95 10, 140 28 C185 46, 210 28, 260 28"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M20 28 C70 28, 95 46, 140 28 C185 10, 210 28, 260 28"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.45 }}
            transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.circle
            cx="140"
            cy="28"
            r="3.5"
            fill="#F7CF63"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          />
        </motion.svg>

        <motion.div
          animate={{ opacity: [0.3, 0.95, 0.25, 1, 0.3], scale: [0.75, 1.2, 0.75], rotate: [0, -25, 0] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
          className="absolute -right-6 bottom-1 text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.85)]"
        >
          <SparkleStar className="w-3 h-3" />
        </motion.div>
      </div>

      {/* Word-by-word kinetic editorial headline */}
      <div className="relative max-w-3xl">
        <motion.div
          animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.6, 1.3, 0.6], rotate: [0, 45, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="hidden sm:block absolute -top-4 -right-6 text-gold-bright drop-shadow-[0_0_10px_rgba(247,207,99,0.9)] pointer-events-none"
          aria-hidden="true"
        >
          <SparkleStar className="w-4 h-4" />
        </motion.div>

        <h1
          aria-label={ANNIVERSARY_CONFIG.heroHeadline}
          className="font-editorial font-semibold text-[clamp(2.75rem,6vw,4.85rem)] leading-[1.08] text-pearl text-balance flex flex-wrap justify-center gap-x-[0.26em] gap-y-1"
        >
          {HEADLINE_WORDS.map((word, idx) => {
            const isHighlight = idx >= HEADLINE_WORDS.length - 2;
            return (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.65,
                  delay: 0.25 + idx * 0.085,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  isHighlight
                    ? 'italic text-gold-bright font-medium drop-shadow-[0_0_20px_rgba(231,200,106,0.28)]'
                    : ''
                }
              >
                {word}
              </motion.span>
            );
          })}
        </h1>
      </div>

      {/* Center-expanding golden hairline with glowing center spark */}
      <div className="relative mt-8 flex items-center justify-center">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-44 bg-gradient-to-r from-transparent via-gold/85 to-transparent origin-center"
        />
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.35, 0.8] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.95)]"
          aria-hidden="true"
        >
          <SparkleStar className="w-3 h-3" />
        </motion.div>
      </div>

      {/* Primary Start CTA with radiant golden candlelight glow & orbiting sparkles */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="mt-11 flex flex-col items-center"
      >
        <div className="relative group">
          <motion.div
            animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.97, 1.07, 0.97] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-2.5 rounded-xl bg-gold/30 blur-lg pointer-events-none"
            aria-hidden="true"
          />

          <motion.div
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.25, 0.7], y: [0, -5, 0] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="absolute -top-3 -left-4 text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.9)] pointer-events-none"
            aria-hidden="true"
          >
            <SparkleStar className="w-3.5 h-3.5" />
          </motion.div>

          <motion.div
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.3, 0.7], y: [0, 4, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
            className="absolute -bottom-3 -right-4 text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.9)] pointer-events-none"
            aria-hidden="true"
          >
            <SparkleStar className="w-3 h-3" />
          </motion.div>

          <motion.button
            type="button"
            onClick={onStartQuiz}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative inline-flex items-center gap-3 px-8 py-4 rounded-lg bg-gold hover:bg-gold-bright text-midnight text-base sm:text-lg font-semibold shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-midnight cursor-pointer"
          >
            <span>{ANNIVERSARY_CONFIG.startButtonLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom symmetric golden flourish */}
      <motion.svg
        viewBox="0 0 180 24"
        fill="none"
        className="w-40 h-6 mt-12 text-gold/60"
        aria-hidden="true"
      >
        <motion.path
          d="M10 12 Q90 2, 170 12"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 1.2, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.svg>
    </main>
  );
}
