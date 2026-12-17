import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ALBUM_PHOTOS, ANNIVERSARY_CONFIG } from '../data/anniversaryData';
import { MemoryFrame } from './MemoryFrame';
import type { LightboxItem } from './LightboxModal';

interface AlbumViewProps {
  onStartQuiz: () => void;
  onGoHome: () => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

export function AlbumView({ onStartQuiz, onGoHome, onOpenLightbox }: AlbumViewProps) {
  return (
    <main className="max-w-6xl mx-auto px-6 pt-20 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-sm text-champagne hover:text-gold-bright transition-colors mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Αρχική</span>
          </button>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-pearl text-balance">
            Οι στιγμές που κρατάμε
          </h1>
        </div>

        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-bright text-midnight text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
        >
          <span>{ANNIVERSARY_CONFIG.startButtonLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
        {ALBUM_PHOTOS.map((photo, idx) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            <MemoryFrame
              image={photo.image}
              caption={photo.caption}
              subtitle={`${photo.dateLabel} · ${photo.location}`}
              onClick={() => onOpenLightbox(photo)}
            />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
