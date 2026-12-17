import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera } from 'lucide-react';

export interface LightboxItem {
  image: string;
  caption: string;
  dateLabel?: string;
  location?: string;
  lightBg?: boolean;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/90 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Κλείσιμο προβολής"
            className="fixed top-5 right-5 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-velvet border border-gold/35 text-pearl hover:border-gold hover:text-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl w-full bg-velvet rounded-2xl overflow-hidden border border-gold/30 p-4 sm:p-5 candle-card-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`w-full max-h-[70vh] rounded-xl overflow-hidden flex items-center justify-center ${
                item.lightBg ? 'bg-[#FAF6F0] p-4' : 'bg-midnight'
              }`}
            >
              {!imgError ? (
                <img
                  src={item.image}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full max-h-[70vh] object-contain"
                />
              ) : (
                <div className="w-full h-72 flex flex-col items-center justify-center gap-3 text-champagne">
                  <Camera className="w-8 h-8 text-gold/70" aria-hidden="true" />
                  <span className="font-editorial italic text-xl text-pearl">{item.caption}</span>
                </div>
              )}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <p className="font-editorial italic text-2xl text-pearl">{item.caption}</p>
              {(item.dateLabel || item.location) && (
                <p className="text-sm text-champagne flex items-center gap-2 shrink-0">
                  {item.dateLabel && <span>{item.dateLabel}</span>}
                  {item.dateLabel && item.location && <span aria-hidden="true">·</span>}
                  {item.location && <span>{item.location}</span>}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
