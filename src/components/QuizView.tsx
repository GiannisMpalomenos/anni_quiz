import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Heart, Film } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/anniversaryData';
import { MemoryFrame } from './MemoryFrame';
import { CandleIcon, SparkleStar } from './CandleAmbient';
import type { LightboxItem } from './LightboxModal';

interface QuizViewProps {
  currentIndex: number;
  selectedAnswers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onNext: () => void;
  onGoHome: () => void;
  onOpenLightbox: (item: LightboxItem) => void;
  onVideoPageActiveChange?: (isActive: boolean) => void;
}

export function QuizView({
  currentIndex,
  selectedAnswers,
  onSelectAnswer,
  onNext,
  onGoHome,
  onOpenLightbox,
  onVideoPageActiveChange,
}: QuizViewProps) {
  const question = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = selectedAnswers[question.id];
  const hasAnswered = selectedOption !== undefined;
  const isCorrect = hasAnswered && selectedOption === question.correctIndex;
  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;
  const hasImage = Boolean(question.image);
  const hasVideo = Boolean(question.videoUrl);

  const [showVideoStage, setShowVideoStage] = useState(false);
  const [needsSoundTap, setNeedsSoundTap] = useState(false);
  const [needsPlayTap, setNeedsPlayTap] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Reset video stage whenever moving to another question
  useEffect(() => {
    setShowVideoStage(false);
    setNeedsSoundTap(false);
    setNeedsPlayTap(false);
    setVideoError(false);
  }, [question.id]);

  // Transition automatically to the dedicated video page right after answering a video question
  useEffect(() => {
    if (!hasVideo || !hasAnswered) return;
    const timer = window.setTimeout(() => {
      setShowVideoStage(true);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [hasVideo, hasAnswered]);

  // Attempt unmuted playback; if browser blocks unmuted autoplay after timeout, fallback to muted + unmute button
  useEffect(() => {
    if (!showVideoStage || !question.videoUrl) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    let cancelled = false;
    const startPlayback = async () => {
      try {
        videoEl.muted = false;
        await videoEl.play();
        if (!cancelled) {
          setNeedsSoundTap(false);
          setNeedsPlayTap(false);
        }
      } catch {
        if (cancelled) return;
        try {
          videoEl.muted = true;
          await videoEl.play();
          if (!cancelled) {
            setNeedsSoundTap(true);
            setNeedsPlayTap(false);
          }
        } catch {
          if (!cancelled) {
            setNeedsPlayTap(true);
          }
        }
      }
    };

    void startPlayback();
    return () => {
      cancelled = true;
    };
  }, [showVideoStage, question.videoUrl]);

  // Notify parent when the dedicated video page is active so background music pauses cleanly
  useEffect(() => {
    onVideoPageActiveChange?.(showVideoStage);
    return () => {
      if (showVideoStage) {
        onVideoPageActiveChange?.(false);
      }
    };
  }, [showVideoStage, onVideoPageActiveChange]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!hasAnswered && ['1', '2', '3', '4'].includes(event.key)) {
        const idx = Number(event.key) - 1;
        if (idx >= 0 && idx < question.options.length) {
          onSelectAnswer(question.id, idx);
        }
      } else if (hasAnswered && (!hasVideo || showVideoStage) && event.key === 'Enter') {
        event.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasAnswered, hasVideo, showVideoStage, question.id, question.options.length, onSelectAnswer, onNext]);

  const handleEnableSound = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = false;
    void videoEl.play();
    setNeedsSoundTap(false);
    setNeedsPlayTap(false);
  };

  const handleManualPlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = false;
    void videoEl.play();
    setNeedsPlayTap(false);
    setNeedsSoundTap(false);
  };

  const stageKey = showVideoStage ? `${question.id}-video` : question.id;

  return (
    <main className="relative max-w-5xl mx-auto px-6 py-16 min-h-screen flex flex-col justify-center">
      {/* Minimal Corner Back Control */}
      <button
        type="button"
        onClick={onGoHome}
        className="fixed top-5 left-5 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-velvet/80 border border-gold/25 text-champagne hover:text-gold-bright hover:border-gold backdrop-blur-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Αρχική</span>
      </button>

      {/* Romantic Keepsake Spread or Dedicated Video Memory Page */}
      <AnimatePresence mode="wait">
        {showVideoStage && question.videoUrl ? (
          <motion.div
            key={stageKey}
            initial={{ opacity: 0, scale: 0.96, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.01, y: -14, filter: 'blur(4px)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left/Center: Framed Vertical Video Player */}
            <div className="lg:col-span-6 relative flex justify-center">
              <motion.div
                animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.96, 1.04, 0.96] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-gold/14 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative w-full max-w-[300px] sm:max-w-[330px] rounded-2xl overflow-hidden bg-midnight border border-gold/40 candle-card-shadow">
                {!videoError ? (
                  <video
                    ref={videoRef}
                    src={question.videoUrl}
                    controls
                    playsInline
                    preload="auto"
                    onError={() => setVideoError(true)}
                    className="w-full max-h-[68vh] object-contain bg-black block"
                  />
                ) : (
                  <div className="w-full aspect-[9/16] flex flex-col items-center justify-center p-6 text-center bg-velvet text-champagne">
                    <Film className="w-8 h-8 text-gold/70 mb-2" aria-hidden="true" />
                    <p className="text-sm">Δεν ήταν δυνατή η φόρτωση του βίντεο.</p>
                  </div>
                )}

                {needsSoundTap && !needsPlayTap && !videoError && (
                  <button
                    type="button"
                    onClick={handleEnableSound}
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-gold text-midnight text-xs font-semibold shadow-lg hover:bg-gold-bright transition-colors cursor-pointer"
                  >
                    Πάτησε για ήχο
                  </button>
                )}

                {needsPlayTap && !videoError && (
                  <button
                    type="button"
                    onClick={handleManualPlay}
                    className="absolute inset-0 flex items-center justify-center bg-midnight/50 backdrop-blur-[2px] cursor-pointer"
                  >
                    <span className="px-5 py-2.5 rounded-xl bg-gold text-midnight text-sm font-semibold shadow-lg hover:bg-gold-bright transition-colors">
                      Αναπαραγωγή βίντεο
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Right: Video Memory Story & Continue */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-gold-bright">
                <Film className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Το πρώτο μας βίντεο</span>
              </div>

              <h2 className="mt-3 font-editorial font-semibold text-3xl sm:text-4xl leading-snug text-pearl text-balance">
                {question.videoTitle ?? question.polaroidCaption}
              </h2>

              {question.memoryNote && (
                <p className="mt-4 font-editorial italic text-xl sm:text-2xl leading-relaxed text-pearl/90">
                  «{question.memoryNote}»
                </p>
              )}

              <div className="mt-8">
                <motion.button
                  type="button"
                  onClick={onNext}
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gold hover:bg-gold-bright text-midnight text-sm sm:text-base font-semibold shadow-[0_0_20px_rgba(212,175,55,0.28)] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                >
                  <span>{isLastQuestion ? 'Δες το Αποτέλεσμα' : 'Επόμενη Στιγμή'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={stageKey}
            initial={{ opacity: 0, scale: 0.97, y: 16, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.01, y: -14, filter: 'blur(4px)' }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className={
              hasImage
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'
                : 'max-w-3xl mx-auto w-full flex flex-col items-center text-center'
            }
          >
            {/* Optional Left: Portrait / Story Image */}
            {hasImage && question.image && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 relative flex justify-center"
              >
                <motion.div
                  animate={{ opacity: [0.35, 0.68, 0.35], scale: [0.96, 1.04, 0.96] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-4 rounded-t-full rounded-b-3xl bg-gold/12 blur-2xl"
                  aria-hidden="true"
                />

                <motion.div
                  animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.7, 1.25, 0.7], rotate: [0, 30, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -top-2 right-6 text-gold-bright drop-shadow-[0_0_8px_rgba(247,207,99,0.9)] z-10"
                  aria-hidden="true"
                >
                  <SparkleStar className="w-4 h-4" />
                </motion.div>

                <div className="relative w-full max-w-sm">
                  <MemoryFrame
                    image={question.image}
                    caption={question.polaroidCaption}
                    aspectClass={question.imageVariant === 'story' ? 'aspect-[9/16]' : 'aspect-[4/5]'}
                    variant={question.imageVariant ?? 'arch'}
                    onClick={() =>
                      onOpenLightbox({
                        image: question.image as string,
                        caption: question.polaroidCaption,
                        dateLabel: question.dateLabel,
                        location: question.location,
                      })
                    }
                  />
                </div>
              </motion.div>
            )}

            {/* Poetic Prompt, Whispered Memory Plaques & Story Unfold */}
            <div
              className={
                hasImage
                  ? 'lg:col-span-7 flex flex-col justify-center'
                  : 'w-full flex flex-col items-center'
              }
            >
              {!hasImage && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-3"
                >
                  <CandleIcon className="w-7 h-10" />
                </motion.div>
              )}

              {/* Delicate animated golden flourish */}
              <motion.svg
                viewBox="0 0 160 20"
                fill="none"
                className="w-32 h-5 mb-4 text-gold/75"
                aria-hidden="true"
              >
                <motion.path
                  d="M4 10 C42 10, 58 3, 80 10 C102 17, 118 10, 156 10"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.circle
                  cx="80"
                  cy="10"
                  r="2.4"
                  fill="#F7CF63"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                />
              </motion.svg>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial font-semibold text-3xl sm:text-[2.6rem] leading-[1.18] text-pearl text-balance"
              >
                {question.question}
              </motion.h1>

              {/* 2x2 Poetic Choice Plaques */}
              <div className="mt-8 w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
                {question.options.map((optionText, idx) => {
                  const isSelected = selectedOption === idx;
                  const isRightOption = idx === question.correctIndex;

                  let plaqueStyle =
                    'bg-velvet/75 border-gold/22 text-pearl hover:border-gold/75 hover:bg-velvet-light/90 hover:shadow-[0_0_24px_rgba(212,175,55,0.14)]';
                  let opacityClass = 'opacity-100';

                  if (hasAnswered) {
                    if (isRightOption) {
                      plaqueStyle =
                        'bg-emerald-tint border-emerald-soft/80 text-pearl shadow-[0_0_24px_rgba(78,168,133,0.18)]';
                    } else if (isSelected && !isRightOption) {
                      plaqueStyle = 'bg-rose-tint border-rose-deep/80 text-pearl';
                    } else {
                      plaqueStyle = 'bg-velvet/35 border-gold/10 text-champagne';
                      opacityClass = 'opacity-40';
                    }
                  }

                  return (
                    <motion.button
                      key={optionText}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => onSelectAnswer(question.id, idx)}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.14 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={!hasAnswered ? { y: -2, scale: 1.01 } : undefined}
                      whileTap={!hasAnswered ? { scale: 0.99 } : undefined}
                      className={`group relative text-left p-5 rounded-2xl border backdrop-blur-sm transition-all duration-300 flex flex-col justify-between gap-3 min-h-[108px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${plaqueStyle} ${opacityClass} ${
                        !hasAnswered ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`transition-colors duration-200 ${
                            hasAnswered && isRightOption
                              ? 'text-emerald-soft'
                              : hasAnswered && isSelected
                              ? 'text-rose-deep'
                              : 'text-gold/65 group-hover:text-gold-bright'
                          }`}
                        >
                          <SparkleStar className="w-3.5 h-3.5" />
                        </span>

                        {hasAnswered && isRightOption && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-soft">
                            <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                            <span>Η στιγμή μας</span>
                          </span>
                        )}

                        {hasAnswered && isSelected && !isRightOption && (
                          <span className="text-xs font-medium text-rose-deep">Επιλογή σου</span>
                        )}
                      </div>

                      <span className="font-editorial text-xl sm:text-[1.35rem] leading-snug text-pearl">
                        {optionText}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Unfolded Romantic Memory Story (for non-video questions) */}
              <AnimatePresence>
                {hasAnswered && !hasVideo && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`mt-8 pt-6 border-t border-gold/25 w-full ${
                      hasImage ? '' : 'flex flex-col items-center text-center'
                    }`}
                  >
                    {!isCorrect && (
                      <div className="flex items-center gap-2 text-sm font-medium mb-2.5">
                        <Heart className="w-4 h-4 text-gold-bright" aria-hidden="true" />
                        <span className="text-gold-bright">Μια γλυκιά ανάμνηση από τότε</span>
                      </div>
                    )}

                    {question.memoryNote && (
                      <p className="font-editorial italic text-xl sm:text-2xl leading-relaxed text-pearl/90 max-w-2xl">
                        «{question.memoryNote}»
                      </p>
                    )}

                    {question.noteImage && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            image: question.noteImage as string,
                            caption: question.polaroidCaption,
                            dateLabel: question.dateLabel,
                            location: question.location,
                            lightBg: question.noteImageLightBg,
                          })
                        }
                        aria-label={`Προβολή φωτογραφίας: ${question.polaroidCaption}`}
                        className={`mt-4 w-full rounded-2xl overflow-hidden border border-gold/35 hover:border-gold/70 candle-card-shadow transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                          question.noteImageLightBg
                            ? 'max-w-xs sm:max-w-sm bg-[#FAF6F0] p-4'
                            : 'max-w-lg bg-midnight'
                        }`}
                      >
                        <img
                          src={question.noteImage}
                          alt={question.polaroidCaption}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto max-h-[44vh] object-contain mx-auto block"
                        />
                      </button>
                    )}

                    <div className={`mt-6 flex ${hasImage ? 'justify-end' : 'justify-center'}`}>
                      <motion.button
                        type="button"
                        onClick={onNext}
                        whileHover={{ scale: 1.025 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gold hover:bg-gold-bright text-midnight text-sm sm:text-base font-semibold shadow-[0_0_20px_rgba(212,175,55,0.28)] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                      >
                        <span>{isLastQuestion ? 'Δες το Αποτέλεσμα' : 'Επόμενη Στιγμή'}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
