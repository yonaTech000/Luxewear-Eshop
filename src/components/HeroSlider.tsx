import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getHeroImagesList } from '../utils/imageOrganizer';
import { AdaptiveImage } from './AdaptiveImage';

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [brightness, setBrightness] = useState(0.5);
  const images = getHeroImagesList(10);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoPlay(false);
  };

  useEffect(() => {
    if (!autoPlay || images.length === 0) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [autoPlay, images.length]);

  if (images.length === 0) {
    return (
      <div className="relative w-full h-[45vh] md:h-[55vh] lg:h-[70vh] bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <p className="text-white text-lg">Loading premium collection...</p>
      </div>
    );
  }

  const currentImage = images[currentIndex];

  const overlayOpacity = brightness > 0.68 ? 0.82 : brightness < 0.34 ? 0.45 : 0.62;
  const overlayStrength = brightness > 0.68 ? 'from-black/80 via-black/45 to-transparent' : 'from-black/70 via-black/10 to-transparent';

  return (
    <section className="relative w-full overflow-hidden bg-slate-950">
      <div className="grid h-[45vh] md:h-[55vh] lg:h-[70vh] lg:grid-cols-[40%_60%]">
        {/* Left marketing column */}
        <div className="flex items-center px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Curated collections</p>
            <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
              Premium imported fashion, refined for Kenya
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">
              Discover curated collections of designer-quality clothing, footwear, and accessories with fast WhatsApp service.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#collections"
                className="inline-flex items-center justify-center rounded-full brand-gold px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-95"
              >
                Explore Collection
              </a>
              <a
                href={`https://wa.me/254716194441?text=${encodeURIComponent('Hello LuxeWear Kenya, I would like to order or inquire about collections.')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right image slider column */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage.filename}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <AdaptiveImage
                src={currentImage.path}
                alt={currentImage.alt}
                containerClassName="h-full w-full"
                objectPosition="center"
                className="will-change-transform"
                onLoadMetrics={({ brightness: loadedBrightness }) => setBrightness(loadedBrightness)}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${overlayStrength}`}
                style={{ opacity: overlayOpacity }}
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute left-4 top-4 z-20 flex gap-3">
            <button
              onClick={prevSlide}
              className="rounded-full border border-white/10 bg-black/40 p-2 text-white transition hover:bg-black/60"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="rounded-full border border-white/10 bg-black/40 p-2 text-white transition hover:bg-black/60"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="absolute left-6 bottom-6 z-20 flex items-center gap-3">
            <div className="flex items-center rounded-full bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300 shadow-lg shadow-black/20">
              {currentIndex + 1} / {images.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
