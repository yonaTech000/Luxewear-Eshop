import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getImagesByCategory } from '../utils/imageOrganizer';
import { AdaptiveImage } from './AdaptiveImage';
import { ImageCategory } from '../types/product';
import type { Collection } from '../types/product';

interface CollectionHeroProps {
  collection: Collection;
}

export function CollectionHero({ collection }: CollectionHeroProps) {
  const category = collection.displayConfig.heroImageCategory as ImageCategory;
  const images = getImagesByCategory(category);
  const [activeIndex, setActiveIndex] = useState(0);
  const [brightness, setBrightness] = useState(0.5);

  useEffect(() => {
    if (images.length < 2) return;
    const interval = window.setInterval(() => {
      setActiveIndex((value) => (value + 1) % images.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [images.length]);

  const activeImage = images[activeIndex] ?? images[0];
  const overlayStrength = brightness > 0.7 ? 'from-black/80 via-black/40 to-transparent' : 'from-black/65 via-black/15 to-transparent';
  const overlayOpacity = brightness > 0.7 ? 0.86 : 0.64;

  return (
    <section className="relative overflow-hidden rounded-3xl mx-4 my-8 md:mx-8">
      <div className="relative h-[55vh] min-h-[420px] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage?.filename ?? activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <AdaptiveImage
              src={activeImage?.path ?? '/img/collection.png'}
              alt={collection.name}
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

        <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-10">
          <div className="flex justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-3 text-sm font-semibold text-white transition hover:bg-black/60"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </div>

          <div className="max-w-3xl rounded-[2rem] border border-white/10 bg-black/40 p-8 backdrop-blur-xl shadow-soft">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">{collection.name}</p>
            <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              {collection.name}
            </h1>
            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              {collection.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-900 transition hover:-translate-y-0.5"
              >
                Browse products
              </Link>
              <a
                href={`https://wa.me/254716194441?text=${encodeURIComponent(`Hello LuxeWear Kenya, I am interested in your ${collection.name} collection.`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
              >
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
