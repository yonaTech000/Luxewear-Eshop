import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { COLLECTIONS } from '../utils/collectionConfig';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { SEO } from '../components/SEO';
import { createWhatsAppLink } from '../utils/whatsapp';
import { CollectionHero } from '../components/CollectionHero';

export default function Collection() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();

  const collection = type ? COLLECTIONS[type as keyof typeof COLLECTIONS] : null;

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Collection Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft size={20} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const collectionProducts = products.filter(
    p => p.category.toLowerCase() === collection.id || 
    (collection.id === 'footwear' && p.category === 'Shoes')
  );

  return (
    <>
      <SEO
        title={`${collection.name} | LuxeWear Kenya`}
        description={collection.description}
      />
      <CollectionHero collection={collection} />

      {/* Products Grid */}
      <section className="px-6 md:px-8 py-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:flex lg:items-end lg:justify-between"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Shop {collection.name}
            </h2>
            <p className="text-slate-400">
              {collectionProducts.length} items available in this collection
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0">
            <a
              href="/shop"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse all styles
            </a>
            <a
              href={createWhatsAppLink(`Hello LuxeWear Kenya, I would like to explore products in the ${collection.name} collection.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand-whatsapp px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-whatsapp/95"
            >
              Ask on WhatsApp
            </a>
          </div>
        </motion.div>

        {collectionProducts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {collectionProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <p className="text-slate-400 text-lg mb-6">
              Products coming soon to this collection!
            </p>
            <a
              href={createWhatsAppLink('Hello LuxeWear Kenya, I would like to inquire about upcoming products.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand-whatsapp text-slate-950 px-6 py-3 font-semibold hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              Contact us on WhatsApp
            </a>
          </motion.div>
        )}
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 mx-4 md:mx-8 my-12 rounded-3xl px-8 py-12 text-center lg:mx-auto lg:max-w-6xl lg:px-12"
      >
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Can't find what you're looking for?
        </h3>
        <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
          Our team can help you find the perfect item. Chat with us on WhatsApp for personalized recommendations.
        </p>
        <a
          href={createWhatsAppLink(`Hello LuxeWear Kenya, I need help finding something in the ${collection.name} collection.`)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-brand-whatsapp text-slate-950 px-8 py-3 font-semibold hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          Chat with us
        </a>
      </motion.section>
    </>
  );
}
