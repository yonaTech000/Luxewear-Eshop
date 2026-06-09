import { useEffect, useMemo, useState } from 'react';

import type { CSSProperties } from 'react';

interface AdaptiveImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  style?: CSSProperties;
  onLoadMetrics?: (metrics: { orientation: 'landscape' | 'portrait' | 'square'; brightness: number }) => void;
}

export function AdaptiveImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  objectPosition = 'center',
  priority = false,
  style,
  onLoadMetrics,
}: AdaptiveImageProps) {
  const [orientation, setOrientation] = useState<'landscape' | 'portrait' | 'square'>('landscape');
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.src = src;
    image.onload = () => {
      const naturalWidth = image.naturalWidth;
      const naturalHeight = image.naturalHeight;
      let nextOrientation: 'landscape' | 'portrait' | 'square' = 'landscape';
      if (naturalWidth >= naturalHeight * 1.2) {
        nextOrientation = 'landscape';
      } else if (naturalHeight >= naturalWidth * 1.2) {
        nextOrientation = 'portrait';
      } else {
        nextOrientation = 'square';
      }
      setOrientation(nextOrientation);

      let brightness = 0.5;
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const sampleSize = 16;
          canvas.width = sampleSize;
          canvas.height = sampleSize;
          ctx.drawImage(image, 0, 0, sampleSize, sampleSize);
          const pixels = ctx.getImageData(0, 0, sampleSize, sampleSize).data;
          let total = 0;
          let count = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];
            total += (r + g + b) / 3;
            count += 1;
          }
          brightness = total / count / 255;
        }
      } catch {
        brightness = 0.5;
      }

      setLoaded(true);
      setError(false);
      onLoadMetrics?.({ orientation: nextOrientation, brightness });
    };
    image.onerror = () => {
      setLoaded(true);
      setError(true);
    };
  }, [src, onLoadMetrics]);

  const imageFit = useMemo(() => {
    if (orientation === 'portrait') return 'object-contain';
    return 'object-cover';
  }, [orientation]);

  return (
    <div className={`relative overflow-hidden bg-slate-950 ${containerClassName}`}>
      {error ? (
        <div className="flex min-h-full items-center justify-center bg-slate-900/90 px-6 py-10 text-center text-sm font-semibold text-slate-200">
          Image unavailable
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`min-h-full min-w-full transition duration-500 ${imageFit} object-${objectPosition} ${className}`}
          style={style}
        />
      )}
      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse bg-slate-950/70" aria-hidden="true" />
      )}
    </div>
  );
}
