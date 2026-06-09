import { useMemo, useRef, useState, type PointerEvent, type TouchEvent, type WheelEvent } from 'react';
import { Maximize2, Minus, Plus, RefreshCw } from 'lucide-react';
import { AdaptiveImage } from './AdaptiveImage';

interface GalleryImage {
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
}

const MIN_SCALE = 1;
const MAX_SCALE = 3;

export function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const [isHovering, setIsHovering] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [touchDistance, setTouchDistance] = useState<number | null>(null);
  const [touchScale, setTouchScale] = useState(scale);
  const imageContainerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const activeImage = images[activeIndex] || images[0];

  const clampScale = (value: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleWheel = (event: WheelEvent) => {
    event.preventDefault();
    const nextScale = clampScale(scale - event.deltaY * 0.0015);
    setScale(nextScale);
  };

  const handlePointerDown = (event: PointerEvent) => {
    if (scale <= 1) return;
    const startX = event.clientX - position.x;
    const startY = event.clientY - position.y;
    setDragStart({ x: startX, y: startY });
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!dragStart || scale <= 1) return;
    const nextX = event.clientX - dragStart.x;
    const nextY = event.clientY - dragStart.y;
    setPosition({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    setDragStart(null);
  };

  const handleTouchStart = (event: TouchEvent) => {
    if (event.touches.length === 2) {
      const first = event.touches.item(0);
      const second = event.touches.item(1);
      if (!first || !second) return;
      const distance = Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY);
      setTouchDistance(distance);
      setTouchScale(scale);
      touchStartX.current = null;
      touchDeltaX.current = 0;
      return;
    }

    // single-finger swipe start
    if (event.touches.length === 1) {
      const first = event.touches.item(0);
      if (first) {
        touchStartX.current = first.clientX;
        touchDeltaX.current = 0;
      }
    }
  };

  const handleTouchMove = (event: TouchEvent) => {
    if (event.touches.length === 2 && touchDistance !== null) {
      const first = event.touches.item(0);
      const second = event.touches.item(1);
      if (!first || !second) return;
      const nextDistance = Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY);
      const distanceDelta = nextDistance - touchDistance;
      setScale(clampScale(touchScale + distanceDelta * 0.005));
      return;
    }

    // handle single-finger horizontal swipe tracking
    if (event.touches.length === 1 && touchStartX.current !== null) {
      const first = event.touches.item(0);
      if (!first) return;
      touchDeltaX.current = first.clientX - touchStartX.current;
    }
  };

  const handleTouchEnd = () => {
    // evaluate swipe
    if (touchStartX.current !== null) {
      const delta = touchDeltaX.current;
      const threshold = 50;
      if (delta > threshold && activeIndex > 0) {
        setActiveIndex((i) => i - 1);
      } else if (delta < -threshold && activeIndex < images.length - 1) {
        setActiveIndex((i) => i + 1);
      }
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setTouchDistance(null);
  };

  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleFullscreen = async () => {
    const element = imageContainerRef.current;
    if (!element) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await element.requestFullscreen?.();
  };

  const transformStyle = useMemo(
    () => ({
      transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
      transition: dragStart ? 'none' : 'transform 180ms ease-out',
    }),
    [position.x, position.y, scale, dragStart]
  );

  return (
    <div className="space-y-5">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-3 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-3">
          <div className="space-y-1">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Product gallery</p>
            <p className="text-sm text-slate-300">Pinch, hover, and pan to explore every detail.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setScale((current) => clampScale(current - 0.25))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-slate-100 transition hover:bg-white/10"
              aria-label="Zoom out"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setScale((current) => clampScale(current + 0.25))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-slate-100 transition hover:bg-white/10"
              aria-label="Zoom in"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 px-4 text-slate-100 transition hover:bg-white/10"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 px-4 text-slate-100 transition hover:bg-white/10"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          ref={imageContainerRef}
          className="relative h-auto min-h-[55vh] md:min-h-[70vh] lg:min-h-[85vh] xl:min-h-[90vh] overflow-hidden rounded-[2rem] bg-slate-950/90"
          onMouseEnter={() => {
            setIsHovering(true);
            if (scale === 1) setScale(1.05);
          }}
          onMouseLeave={() => {
            setIsHovering(false);
            if (scale > 1 && !dragStart) setScale(1);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
          role="region"
          aria-label="Product image viewer"
        >
          <AdaptiveImage
            src={activeImage.src}
            alt={activeImage.alt}
            containerClassName="absolute inset-0 flex items-center justify-center"
            className="w-full h-full object-contain"
            objectPosition="center"
            style={transformStyle}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => handleThumbnailClick(index)}
            className={`overflow-hidden rounded-3xl border transition focus:outline-none focus:ring-2 focus:ring-brand-accent ${
              index === activeIndex ? 'border-brand-accent bg-brand-accent/10' : 'border-white/10 bg-slate-950/70'
            }`}
            aria-label={`View image ${index + 1}`}
          >
            <div className="h-24 w-full">
              <AdaptiveImage
                src={image.src}
                alt={image.alt}
                containerClassName="h-24 w-full rounded-3xl overflow-hidden"
                className="w-full h-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
