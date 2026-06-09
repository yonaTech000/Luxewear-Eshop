import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Product } from '../types/product';
import { createProductWhatsAppLink } from '../utils/whatsapp';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { AdaptiveImage } from './AdaptiveImage';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({
  product,
  index = 0,
}: ProductCardProps) {
  const imageSrc = product.gallery?.[0] ?? product.image;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 shadow-soft transition will-change-transform hover:-translate-y-0.5"
    >
      <Link
        to={`/product/${product.id}`}
        className="block overflow-hidden"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950">
          <AdaptiveImage
            src={imageSrc}
            alt={product.name}
            className="transition duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 top-4 flex items-center justify-between px-4">
            <span className="rounded-full bg-black/70 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-slate-200">
              {product.category}
            </span>
            <span className="rounded-full bg-brand-whatsapp px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-950">
              KES {product.price.toLocaleString()}
            </span>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        </div>
      </Link>

      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-3 text-sm uppercase tracking-[0.22em] text-slate-400">
          <span>{product.category}</span>
          <span>KES {product.price.toLocaleString()}</span>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-white">
            {product.name}
          </h3>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-300">
            {product.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.colors.slice(0, 3).map((color) => (
            <span
              key={color}
              className="rounded-full bg-slate-800 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-400"
            >
              {color}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent transition hover:text-white"
          >
            View
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href={createProductWhatsAppLink(product.name)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-whatsapp px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
          >
            <ShoppingBag className="h-4 w-4" />
            Order
          </a>
        </div>
      </div>
    </motion.article>
  );
}