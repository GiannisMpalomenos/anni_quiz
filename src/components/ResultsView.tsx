import { motion } from 'motion/react';
import { RotateCcw, Home } from 'lucide-react';
import { QUIZ_QUESTIONS, SCORE_TIERS } from '../data/anniversaryData';
import { SparkleStar } from './CandleAmbient';

interface ResultsViewProps {
  selectedAnswers: Record<string, number>;
  onRestartQuiz: () => void;
  onGoHome: () => void;
}

const HARMONIC_BARS = [
  { id: 1, minScale: 0.35, maxScale: 0.9, duration: 1.4, delay: 0 },
  { id: 2, minScale: 0.45, maxScale: 1.0, duration: 1.15, delay: 0.18 },
  { id: 3, minScale: 0.3, maxScale: 0.78, duration: 1.55, delay: 0.32 },
  { id: 4, minScale: 0.5, maxScale: 0.95, duration: 1.25, delay: 0.1 },
  { id: 5, minScale: 0.35, maxScale: 0.72, duration: 1.5, delay: 0.26 },
];

export function ResultsView({
  selectedAnswers,
  onRestartQuiz,
  onGoHome,
}: ResultsViewProps) {
  const totalQuestions = QUIZ_QUESTIONS.length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  const tier =
    SCORE_TIERS.find((item) => ratio >= item.minRatio) ?? SCORE_TIERS[SCORE_TIERS.length - 1];

  const lineOneWords = (tier.dialogueLines?.[0] ?? tier.title).split(' ');
  const lineTwoWords = (tier.dialogueLines?.[1] ?? '').split(' ').filter(Boolean);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden">
      {/* Subtle Cosmic Orbital Motion Graphics Backdrop */}
      <div
        className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        {/* Warm golden starlight aura */}
        <motion.div
          animate={{ opacity: [0.32, 0.55, 0.32], scale: [0.95, 1.06, 0.95] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-[34rem] h-[34rem] rounded-full bg-gold/10 blur-3xl"
        />

        {/* Rotating concentric planetary / spacecraft orbital rings */}
        <motion.svg
          viewBox="0 0 700 700"
          fill="none"
          className="w-[40rem] sm:w-[48rem] h-[40rem] sm:h-[48rem] text-gold/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse
            cx="350"
            cy="350"
            rx="315"
            ry="135"
            transform="rotate(-22 350 350)"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="4 7"
          />
          <circle cx="635" cy="235" r="3" fill="#F7CF63" fillOpacity="0.85" />
          <circle cx="65" cy="465" r="2.2" fill="#E7C86A" fillOpacity="0.7" />
        </motion.svg>

        <motion.svg
          viewBox="0 0 700 700"
          fill="none"
          className="absolute w-[34rem] sm:w-[42rem] h-[34rem] sm:h-[42rem] text-gold/16"
          animate={{ rotate: -360 }}
          transition={{ duration: 58, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse
            cx="350"
            cy="350"
            rx="255"
            ry="110"
            transform="rotate(28 350 350)"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <circle cx="570" cy="470" r="2.6" fill="#F7CF63" fillOpacity="0.8" />
        </motion.svg>
      </div>

      {/* Central Foreground Composition */}
      <div className="relative z-10 flex flex-col items-center max-w-3xl w-full">
        {/* Top Celestial Twin-Star & Eridian Pentagon Emblem */}
        <div className="relative flex items-center justify-center mb-5">
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.75, 1.25, 0.75], rotate: [0, 25, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-7 top-2 text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.85)]"
            aria-hidden="true"
          >
            <SparkleStar className="w-3 h-3" />
          </motion.div>

          <motion.svg
            viewBox="0 0 88 88"
            fill="none"
            className="w-16 h-16 sm:w-20 sm:h-20 text-gold-bright"
            aria-hidden="true"
          >
            {/* Outer celestial orbit */}
            <motion.circle
              cx="44"
              cy="44"
              r="34"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.45"
              strokeDasharray="3 5"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '44px', originY: '44px' }}
            />

            {/* Eridian 5-sided geometric motif */}
            <motion.polygon
              points="44,15 71.6,35 61.1,67.5 26.9,67.5 16.4,35"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Inner pulsing twin-star core */}
            <motion.circle
              cx="44"
              cy="44"
              r="4.5"
              fill="#F7CF63"
              animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '44px', originY: '44px' }}
            />
          </motion.svg>

          <motion.div
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1.2, 0.8], rotate: [0, -25, 0] }}
            transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
            className="absolute -right-7 bottom-2 text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.85)]"
            aria-hidden="true"
          >
            <SparkleStar className="w-2.5 h-2.5" />
          </motion.div>
        </div>

        {/* Minimal unboxed score readout */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-baseline justify-center gap-2.5 text-gold-bright tabular-nums"
        >
          <span className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight drop-shadow-[0_0_16px_rgba(231,200,106,0.28)]">
            {correctCount} / {totalQuestions}
          </span>
          <span className="text-sm sm:text-base text-champagne font-normal">
            σωστές απαντήσεις
          </span>
        </motion.div>

        {/* Kinetic Word-by-Word Project Hail Mary Quote */}
        {tier.dialogueLines ? (
          <blockquote className="mt-7 max-w-2xl space-y-3 text-balance">
            <p className="font-editorial text-[clamp(1.45rem,2.9vw,2.15rem)] leading-snug text-pearl/90 flex flex-wrap justify-center gap-x-[0.26em] gap-y-1">
              {lineOneWords.map((word, idx) => (
                <motion.span
                  key={`l1-${word}-${idx}`}
                  initial={{ opacity: 0, y: 14, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.55,
                    delay: 0.3 + idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </p>

            <p className="font-editorial italic font-semibold text-[clamp(2.25rem,4.8vw,3.6rem)] leading-[1.12] text-gold-bright drop-shadow-[0_0_24px_rgba(231,200,106,0.34)] flex flex-wrap justify-center gap-x-[0.26em] gap-y-1">
              {lineTwoWords.map((word, idx) => (
                <motion.span
                  key={`l2-${word}-${idx}`}
                  initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.65,
                    delay: 0.85 + idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </p>
          </blockquote>
        ) : (
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl font-editorial font-semibold text-[clamp(2.35rem,5vw,3.9rem)] leading-[1.1] text-pearl text-balance"
          >
            {tier.title}
          </motion.h1>
        )}

        {/* Expanding Golden Divider + Eridian Harmonic Pulse + Explicit Attribution */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 flex flex-col items-center gap-4"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-px w-44 bg-gradient-to-r from-transparent via-gold/75 to-transparent origin-center"
            />
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.3, 0.85] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.9)]"
              aria-hidden="true"
            >
              <SparkleStar className="w-2.5 h-2.5" />
            </motion.div>
          </div>

          {/* Rocky's musical chord resonance + Project Hail Mary citation */}
          <div className="flex items-center gap-3 text-xs sm:text-sm tracking-wide text-champagne/90">
            <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
              {HARMONIC_BARS.map((bar) => (
                <motion.span
                  key={bar.id}
                  animate={{ scaleY: [bar.minScale, bar.maxScale, bar.minScale] }}
                  transition={{
                    duration: bar.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: bar.delay,
                  }}
                  className="w-0.5 h-full rounded-full bg-gold-bright/80 origin-bottom"
                />
              ))}
            </div>
            <span>Rocky</span>
            <span aria-hidden="true" className="text-gold/70">
              ·
            </span>
            <span className="italic font-editorial text-base sm:text-lg text-gold-bright">
              Project Hail Mary
            </span>
          </div>
        </motion.div>

        {/* Minimal Centered Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <div className="relative group">
            <motion.div
              animate={{ opacity: [0.38, 0.78, 0.38], scale: [0.96, 1.06, 0.96] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-2 rounded-xl bg-gold/25 blur-lg pointer-events-none"
              aria-hidden="true"
            />
            <motion.button
              type="button"
              onClick={onRestartQuiz}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-gold hover:bg-gold-bright text-midnight text-sm sm:text-base font-semibold shadow-[0_0_22px_rgba(212,175,55,0.3)] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-midnight cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Παίξε Ξανά</span>
            </motion.button>
          </div>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-champagne hover:text-gold-bright transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg cursor-pointer"
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Αρχική</span>
          </button>
        </motion.div>
      </div>
    </main>
  );
}
