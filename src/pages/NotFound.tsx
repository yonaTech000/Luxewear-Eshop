import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | LuxeWear Kenya"
        description="The page you are looking for does not exist. Return to the LuxeWear Kenya shop or home page."
      />
      <section className="flex min-h-[calc(100vh-120px)] items-center justify-center px-6 py-16 text-center lg:px-10">
        <div className="max-w-3xl rounded-[2rem] border border-white/10 bg-white/5 p-12 shadow-soft">
          <p className="text-sm uppercase tracking-[0.32em] text-brand-accent">404</p>
          <h1 className="mt-4 text-5xl font-semibold text-white">Page not found</h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">The page you are trying to reach is unavailable. Let's get you back to our latest collections.</p>
          <Link
            to="/"
            className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-brand-whatsapp px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
          >
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
        </div>
      </section>
    </>
  );
}
