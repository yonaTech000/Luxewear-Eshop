import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { SEO } from '../components/SEO';
import { createProductWhatsAppLink } from '../utils/whatsapp';
import { ArrowLeft, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductGallery } from '../components/ProductGallery';
import { ProductCard } from '../components/ProductCard';

export default function ProductDetails() {
  const params = useParams();
  const navigate = useNavigate();
  const product = useMemo(
    () => products.find((item) => item.id === params.id),
    [params.id]
  );
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? 'One Size');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? 'Standard');

  if (!product) {
    return (
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center">
          <p className="text-2xl font-semibold text-white">Product not found</p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-whatsapp px-5 py-3 text-sm font-semibold text-slate-950"
          >
            <RefreshCw className="h-4 w-4" />
            Browse Shop
          </button>
        </div>
      </section>
    );
  }

  const galleryImages = product.gallery?.map((src, index) => ({ src, alt: `${product.name} image ${index + 1}` })) ?? [
    { src: product.image, alt: product.name },
  ];

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <SEO
        title={`${product.name} | LuxeWear Kenya`}
        description={product.description}
        image={product.image}
      />
      <section className="px-6 py-12 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to shop
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[55%_30%_15%] lg:items-start">
            <div>
              <ProductGallery images={galleryImages} />
            </div>

            <div className="">
              <div className="lg:sticky lg:top-24 grid gap-6 rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-soft">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-brand-accent/20 bg-brand-accent/10 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-brand-accent">
                    Limited drop
                  </span>
                  <span className="rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-slate-300">
                    Premium import
                  </span>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-brand-accent">Featured product</p>
                  <h1 className="mt-3 text-4xl font-semibold text-white">{product.name}</h1>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{product.description}</p>
                </div>
              </div>

              <div className="rounded-[2rem] bg-brand-900/80 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Price</p>
                <p className="mt-2 text-4xl font-semibold text-white">KES {product.price.toLocaleString()}</p>
                <p className="mt-3 text-sm text-slate-400">Ships in 1-3 business days from our Nairobi hub.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-slate-200">Select size</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${
                          size === selectedSize
                            ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:border-brand-accent/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200">Select color</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${
                          color === selectedColor
                            ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:border-brand-accent/50'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-brand-900/60 p-6 text-sm leading-7 text-slate-300">
                <p className="flex items-center gap-2 text-brand-accent font-semibold uppercase tracking-[0.18em]">
                  <CheckCircle2 className="h-4 w-4" /> Product details
                </p>
                <ul className="mt-4 space-y-3">
                  <li>• <strong>Material:</strong> {product.details.find(d => /cotton|linen|silk|denim|leather|satin|chiffon/i.test(d)) ?? product.details[0]}</li>
                  <li>• <strong>Fit:</strong> {/relaxed|slim|tailor|tailored|slim tailored/i.test(product.description) ? 'Tailored fit' : 'Regular fit'}</li>
                  <li>• <strong>Comfort:</strong> Designed for all-day comfort with premium construction.</li>
                  <li>• <strong>Style:</strong> {product.description}</li>
                  <li>• <strong>Care:</strong> Machine wash cold, gentle cycle. Hang to dry. Low iron if needed.</li>
                  <li>• <strong>Delivery:</strong> Ships in 1-3 business days. Express shipping available on request.</li>
                </ul>
              </div>

                <a
                  href={createProductWhatsAppLink(product.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full bg-brand-whatsapp px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>

            <aside className="space-y-8 rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-soft lg:sticky lg:top-24">
              <div className="rounded-3xl border border-white/10 bg-brand-900/70 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-brand-accent">Quick info</p>
                <div className="mt-4 space-y-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between gap-4">
                    <span>Availability</span>
                    <span>{product.available ? 'In stock' : 'Out of stock'}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>Location</span>
                    <span>Kutus, Kenya</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>Delivery</span>
                    <span>1-3 business days</span>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-brand-900/70 p-6">
                <h2 className="text-xl font-semibold text-white">Product specifications</h2>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                  <li>• Direct imports from trusted suppliers.</li>
                  <li>• Each piece selected for modern Kenyan trends.</li>
                  <li>• Premium packaging available on request.</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Complete the look</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">You may also like</h2>
              </div>
              <p className="max-w-xl text-sm text-slate-400">
                Curated pieces that complement your selected style and bring the full outfit together.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </motion.section>
        )}
    </>
  );
}
