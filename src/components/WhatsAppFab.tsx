import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { createWhatsAppLink } from '../utils/whatsapp';

export function WhatsAppFab() {
  return (
    <motion.a
      href={createWhatsAppLink('Hello LuxeWear Kenya, I would like to make an order.')}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-brand-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-glow shadow-brand-whatsapp/30 transition hover:-translate-y-1 hover:shadow-2xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp Order
    </motion.a>
  );
}
