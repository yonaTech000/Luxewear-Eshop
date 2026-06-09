import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { COLLECTIONS } from '../utils/collectionConfig';
import { getCollectionSlideImages } from '../utils/imageOrganizer';
import { AdaptiveImage } from './AdaptiveImage';
import { ImageCategory } from '../types/product';

const CATEGORY_ORDER: Array<keyof typeof COLLECTIONS> = [
  'women',
  'men',
  'kids',
  'footwear',
  'accessories',
];

function getCollectionSlideData() {
  return CATEGORY_ORDER.map((key) => {
    const collection = COLLECTIONS[key];
    const images = getCollectionSlideImages(collection.displayConfig.heroImageCategory, 3);
    return {
      collection,
      image: images[0]?.path ?? '/img/collection.png',
      subtitle: collection.description,
      categoryLink: `/collections/${collection.id}`,
    };
  });
}

export function CategorySlider() {
  const slides = useMemo(() => getCollectionSlideData(), []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [brightness, setBrightness] = useState(0.5);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  const activeSlide = slides[activeIndex];
  const overlayStrength = brightness > 0.7 ? 'from-black/85 via-black/35 to-transparent' : 'from-black/65 via-black/15 to-transparent';
  const overlayOpacity = brightness > 0.7 ? 0.82 : 0.58;

  return (
    <section id="collections" className="px-6 pb-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Category spotlight</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Explore premium fashion gateways</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex((index) => (index - 1 + slides.length) % slides.length)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
              aria-label="Previous category"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((index) => (index + 1) % slides.length)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
              aria-label="Next category"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/30 shadow-soft">
          <div className="relative aspect-[16/9] sm:aspect-[3/1]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`slide-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <AdaptiveImage
                  src={activeSlide.image}
                  alt={activeSlide.collection.name}
                  containerClassName="h-full w-full"
                  objectPosition="center"
                  className="transition duration-1000"
                  onLoadMetrics={({ brightness: loadedBrightness }) => setBrightness(loadedBrightness)}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${overlayStrength}`}
                  style={{ opacity: overlayOpacity }}
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 flex items-end p-8 sm:p-10">
              <div className="max-w-2xl rounded-[2rem] border border-white/10 bg-black/40 p-8 backdrop-blur-xl shadow-soft">
                <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">
                  {activeSlide.collection.name}
                </p>
                <h3 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
                  {activeSlide.collection.name}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                  {activeSlide.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to={activeSlide.categoryLink}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
                  >
                    Shop {activeSlide.collection.name.split(' ')[0]}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                    {activeIndex + 1} / {slides.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-8 bg-white' : 'w-3 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Go to category ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
