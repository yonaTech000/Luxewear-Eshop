import { Link, NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MapPin, HeartHandshake } from 'lucide-react';
import { WhatsAppFab } from '../WhatsAppFab';
import { createWhatsAppLink } from '../../utils/whatsapp';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function DefaultLayout() {
  return (
    <div className="min-h-screen bg-brand-900 text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
          <Link to="/" className="flex items-center gap-3 group">
            {/* Logo with responsive sizing */}
            <img
              src="/logo.png"
              alt="LuxeWear Kenya Logo"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              loading="eager"
            />
            <span className="text-lg font-semibold tracking-[0.18em] text-white/90 hidden sm:inline">
              LuxeWear Kenya
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${isActive ? 'text-brand-accent' : 'text-slate-300 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <a
            href={createWhatsAppLink('Hello LuxeWear Kenya, I would like to place an order.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-whatsapp px-4 py-2 text-sm font-semibold text-slate-950 shadow-glow shadow-brand-whatsapp/30 transition hover:scale-[1.02]"
          >
            <Phone className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-96 bg-hero-gradient" aria-hidden="true" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10"
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-white/10 bg-black/80 py-12 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="LuxeWear Kenya Logo"
                className="h-12 w-auto object-contain"
              />
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-brand-accent font-semibold">LuxeWear Kenya</p>
                <h2 className="text-lg font-semibold text-white">Fashion Without Limits</h2>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Premium imported fashion delivered across Kenya. Connect with us on WhatsApp for a personalized order experience.
            </p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-accent">Collections</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link to="/collections/women" className="hover:text-white transition">Women's Fashion</Link>
              </li>
              <li>
                <Link to="/collections/men" className="hover:text-white transition">Men's Fashion</Link>
              </li>
              <li>
                <Link to="/collections/kids" className="hover:text-white transition">Kids' Fashion</Link>
              </li>
              <li>
                <Link to="/collections/footwear" className="hover:text-white transition">Footwear</Link>
              </li>
              <li>
                <Link to="/collections/accessories" className="hover:text-white transition">Accessories</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-accent">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-accent" />
                Kutus, Kirinyaga County, Kenya
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-accent" />
                +254716194441
              </li>
              <li className="flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-brand-accent" />
                WhatsApp-driven ordering experience
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} LuxeWear Kenya. All rights reserved.
        </div>
      </footer>
      <WhatsAppFab />
    </div>
  );
}
