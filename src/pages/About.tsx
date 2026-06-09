import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { createWhatsAppLink } from '../utils/whatsapp';
import { Building2, Globe2, Sparkles, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <>
      <SEO
        title="About LuxeWear Kenya"
        description="Learn about LuxeWear Kenya's mission to bring affordable and trendy imported fashion to customers across Kenya."
      />
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.95fr_0.65fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">About us</p>
            <h1 className="text-5xl font-semibold text-white sm:text-6xl">LuxeWear Kenya is fashion without limits.</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              We import premium clothing, shoes, bags, and accessories directly from China, delivering stylish, affordable fashion to customers across Kenya with a personalized WhatsApp shopping experience.
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft">
                <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Mission</p>
                <p className="mt-4 text-slate-300">Provide affordable and trendy fashion to customers across Kenya through fast, trustworthy WhatsApp service.</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft">
                <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Vision</p>
                <p className="mt-4 text-slate-300">Become the most trusted fashion destination in Kenya with premium imports and exceptional customer care.</p>
              </div>
            </div>
            <div className="space-y-4 rounded-[2rem] border border-white/10 bg-black/60 p-8">
              <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Why we stand out</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: <Building2 className="h-5 w-5" />, title: 'Direct Imports', text: 'Streamlined sourcing from global suppliers for premium value.' },
                  { icon: <Sparkles className="h-5 w-5" />, title: 'Latest Trends', text: 'Curated collections inspired by international fashion movements.' },
                  { icon: <HeartHandshake className="h-5 w-5" />, title: 'Customer Focus', text: 'Personalized service entirely through WhatsApp for convenience.' },
                  { icon: <Globe2 className="h-5 w-5" />, title: 'Nationwide Delivery', text: 'Countrywide shipping to Nairobi, Mombasa, Kisumu and beyond.' },
                ].map((feature) => (
                  <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-accent/10 text-brand-accent">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
            >
              Shop with WhatsApp support
            </Link>
          </div>
          <div className="space-y-8">
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 shadow-soft">
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1100&q=80"
                alt="About LuxeWear Kenya"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rounded-[2.5rem] border border-white/10 bg-brand-900/70 p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Direct imports.</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Quality and affordability meet in every order</h2>
              <p className="mt-4 text-slate-300 leading-7">
                We carefully select each shipment to ensure every item reflects modern style, reliable quality, and an accessible price for Kenyan shoppers.
              </p>
              <a
                href={createWhatsAppLink('Hello LuxeWear Kenya, I would like to learn more about your latest imports.')}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
              >
                Chat with us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
