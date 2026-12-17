import { useEffect, useState, useCallback, useRef } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { ANNIVERSARY_CONFIG, QUIZ_QUESTIONS } from './data/anniversaryData';
import { audioEngine, type AudioStatus } from './utils/audioEngine';
import { HomeView } from './components/HomeView';
import { AlbumView } from './components/AlbumView';
import { QuizView } from './components/QuizView';
import { ResultsView } from './components/ResultsView';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { CandleAmbient } from './components/CandleAmbient';

export type AppView = 'HOME' | 'ALBUM' | 'QUIZ' | 'RESULTS';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('HOME');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [audioStatus, setAudioStatus] = useState<AudioStatus>({
    isPlaying: false,
    sourceMode: 'melody',
    isLoading: false,
  });

  const resumeMusicAfterVideoRef = useRef(false);
  const isAudioPlayingRef = useRef(false);

  useEffect(() => {
    isAudioPlayingRef.current = audioStatus.isPlaying;
  }, [audioStatus.isPlaying]);

  useEffect(() => {
    audioEngine.configure(ANNIVERSARY_CONFIG.musicUrl);
    const unsubscribe = audioEngine.subscribe(setAudioStatus);
    return () => {
      unsubscribe();
    };
  }, []);

  const handleStartQuiz = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setCurrentView('QUIZ');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    void audioEngine.play();
  }, []);

  const handleNavigateHome = useCallback(() => {
    setCurrentView('HOME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateAlbum = useCallback(() => {
    setCurrentView('ALBUM');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleAudio = useCallback(() => {
    void audioEngine.toggle();
  }, []);

  const handleVideoPageActiveChange = useCallback((isActive: boolean) => {
    if (isActive) {
      if (isAudioPlayingRef.current) {
        resumeMusicAfterVideoRef.current = true;
        audioEngine.pause();
      }
    } else if (resumeMusicAfterVideoRef.current) {
      resumeMusicAfterVideoRef.current = false;
      void audioEngine.play();
    }
  }, []);

  const handleSelectAnswer = useCallback((questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => {
      if (prev[questionId] !== undefined) return prev;
      return { ...prev, [questionId]: optionIndex };
    });
    const question = QUIZ_QUESTIONS.find((q) => q.id === questionId);
    if (question) {
      audioEngine.playAnswerChime(question.correctIndex === optionIndex);
    }
  }, []);

  const handleNextQuestion = useCallback(() => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentView('RESULTS');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      audioEngine.playCelebration();
    }
  }, [currentIndex]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <CandleAmbient intense={currentView === 'HOME' || currentView === 'RESULTS'} />

        {/* Subtle Floating Corner Audio Control (no header/footer) */}
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-pressed={audioStatus.isPlaying}
          aria-label={audioStatus.isPlaying ? 'Παύση μουσικής' : 'Αναπαραγωγή μουσικής'}
          className={`fixed top-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border backdrop-blur-md transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer ${
            audioStatus.isPlaying
              ? 'bg-gold text-midnight border-gold hover:bg-gold-bright font-semibold'
              : 'bg-velvet/80 text-pearl border-gold/30 hover:border-gold hover:text-gold-bright'
          }`}
        >
          {audioStatus.isPlaying ? (
            <>
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Παύση Ήχου</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Μουσική</span>
            </>
          )}
        </button>

        <div className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.99 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentView === 'HOME' && <HomeView onStartQuiz={handleStartQuiz} />}

              {currentView === 'ALBUM' && (
                <AlbumView
                  onStartQuiz={handleStartQuiz}
                  onGoHome={handleNavigateHome}
                  onOpenLightbox={setLightboxItem}
                />
              )}

              {currentView === 'QUIZ' && (
                <QuizView
                  currentIndex={currentIndex}
                  selectedAnswers={selectedAnswers}
                  onSelectAnswer={handleSelectAnswer}
                  onNext={handleNextQuestion}
                  onGoHome={handleNavigateHome}
                  onOpenLightbox={setLightboxItem}
                  onVideoPageActiveChange={handleVideoPageActiveChange}
                />
              )}

              {currentView === 'RESULTS' && (
                <ResultsView
                  selectedAnswers={selectedAnswers}
                  onRestartQuiz={handleStartQuiz}
                  onGoHome={handleNavigateHome}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </div>
    </MotionConfig>
  );
}
