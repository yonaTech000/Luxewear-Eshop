import { FormEvent, useState } from 'react';
import { SEO } from '../components/SEO';
import { createContactWhatsAppLink } from '../utils/whatsapp';

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const link = createContactWhatsAppLink(name, message || 'I would like to place a new order.');
    window.open(link, '_blank');
  };

  return (
    <>
      <SEO
        title="Contact | LuxeWear Kenya"
        description="Contact LuxeWear Kenya via WhatsApp for orders, delivery information, and fashion inquiries across Kenya."
      />
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_0.7fr] lg:items-start">
          <div className="space-y-8">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Contact</p>
            <h1 className="text-5xl font-semibold text-white sm:text-6xl">Reach out for order support and styling advice.</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Send us a message through the form and we will continue your request on WhatsApp for a seamless shopping experience.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft">
                <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Phone</p>
                <p className="mt-4 text-xl font-semibold text-white">+254716194441</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft">
                <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">Location</p>
                <p className="mt-4 text-xl font-semibold text-white">Kutus, Kirinyaga County</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">WhatsApp form</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Send a quick inquiry</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <label className="block text-sm font-semibold text-slate-200">
                Name
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                  placeholder="Your name"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-200">
                Message
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="mt-3 h-40 w-full rounded-[1.75rem] border border-white/10 bg-slate-950/70 px-5 py-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                  placeholder="I would like to order a product / need guidance..."
                />
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-brand-whatsapp px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
              >
                Send to WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
