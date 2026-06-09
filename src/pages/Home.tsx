import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { SEO } from '../components/SEO';
import { createWhatsAppLink } from '../utils/whatsapp';
import { ProductCard } from '../components/ProductCard';
import { HeroSlider } from '../components/HeroSlider';
import { CategorySlider } from '../components/CategorySlider';
import { TrendingUp, Sparkles, ShieldCheck, Truck } from 'lucide-react';

const heroProducts = products.slice(0, 4);
const testimonials = [
  {
    quote: 'Amazing collection and fast WhatsApp support. I ordered a full outfit and it arrived in 2 days.',
    name: 'Amina K.',
  },
  {
    quote: 'Quality is outstanding for the price. I love the shoes and the personal service via WhatsApp.',
    name: 'Michael N.',
  },
  {
    quote: 'Beautiful bags and accessories. The translation from inquiry to order was seamless.',
    name: 'Faith O.',
  },
];

export default function Home() {
  return (
    <>
      <SEO
        title="LuxeWear Kenya | Fashion Without Limits"
        description="Discover premium imported clothing, shoes, bags and accessories across Kenya with fast WhatsApp ordering."
      />

      {/* Hero Slider Section */}
      <HeroSlider />

      {/* Category Experience Slider */}
      <CategorySlider />

      {/* New Arrival Highlight */}
      <section className="px-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-950/70 via-slate-900/70 to-black/80 p-8 shadow-soft">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">New arrival edit</p>
              <h2 className="text-4xl font-semibold text-white">Fresh premium looks for your next statement outfit</h2>
              <p className="max-w-xl text-lg leading-8 text-slate-300">
                Discover exclusive imported pieces selected for high-end wardrobes in Kenya — from polished evening wear to clean everyday staples.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/shop" className="inline-flex items-center justify-center rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95">
                  Shop the latest drop
                </a>
                <a href={createWhatsAppLink('Hello LuxeWear Kenya, I want to see the latest new arrivals.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80">
              <img
                src="/img/1407443625815229.jpeg"
                alt="New premium fashion arrival"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-3xl border border-white/10 bg-black/60 px-5 py-4 text-sm text-slate-200 backdrop-blur-sm">
                <p className="font-semibold text-white">Satin Midi Dress</p>
                <p className="text-slate-400">Elegant eveningwear with elevated texture.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Featured products</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Shop the latest arrivals</h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-whatsapp hover:text-slate-950"
            >
              View all products
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
          >
            {heroProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="border-t border-white/10 bg-white/5 px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Why choose us</p>
              <h2 className="text-4xl font-semibold text-white">Premium service with nationwide reach</h2>
              <p className="max-w-xl text-lg leading-8 text-slate-300">
                LuxeWear Kenya imports the latest fashion directly from China, delivering quality and trend-forward products across Kenya with trusted WhatsApp support.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: <Sparkles className="h-5 w-5" />, title: 'Direct Imports', text: 'Curated premium fashion sourced for quality and style.' },
                  { icon: <ShieldCheck className="h-5 w-5" />, title: 'Quality Assurance', text: 'Every item is checked for premium craftsmanship.' },
                  { icon: <Truck className="h-5 w-5" />, title: 'Nationwide Delivery', text: 'Fast delivery across Nairobi, Mombasa, Kisumu and beyond.' },
                  { icon: <TrendingUp className="h-5 w-5" />, title: 'Affordable Trends', text: 'Luxury style with prices designed for Kenya.' },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="rounded-3xl border border-white/10 bg-brand-900/80 p-5 shadow-soft"
                  >
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-accent/10 text-brand-accent">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-[2.5rem] bg-gradient-to-br from-brand-900 via-slate-900 to-slate-800 p-8 shadow-soft"
            >
              <div className="rounded-[2rem] border border-white/10 bg-black/40 p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-brand-accent">Delivery Coverage</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Nyeri', 'Embu', 'Kirinyaga'].map((location) => (
                    <div key={location} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
                      {location}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Customer feedback</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">What our customers say</h2>
          </motion.div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((review, index) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft"
              >
                <p className="text-lg leading-8 text-slate-200">"{review.quote}"</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-brand-accent">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black/70 px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[3rem] border border-white/10 bg-white/5 p-10 shadow-soft">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-10 lg:grid-cols-[1.25fr_0.95fr] lg:items-center"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Order with confidence</p>
              <h2 className="mt-4 text-4xl font-semibold text-white">Ready to shop the latest premium fashion?</h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
                Connect directly via WhatsApp and let our team help you choose the best pieces, receive stock updates, and confirm delivery anywhere in Kenya.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <a
                href="/shop"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-900 transition hover:-translate-y-1"
              >
                Browse Shop
              </a>
              <a
                href={createWhatsAppLink('Hello LuxeWear Kenya, I am ready to order.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
