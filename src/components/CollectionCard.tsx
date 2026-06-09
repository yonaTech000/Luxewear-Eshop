import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Collection } from '../types/product';
import { getImagesByCategory } from '../utils/imageOrganizer';
import { ArrowRight, ShoppingBag, Shirt, Users, Package, Watch, Sparkles } from 'lucide-react';
import { AdaptiveImage } from './AdaptiveImage';

interface CollectionCardProps {
  collection: Collection;
  index?: number;
}

const CollectionIconMap = {
  women: ShoppingBag,
  men: Shirt,
  kids: Users,
  footwear: Package,
  accessories: Watch,
  featured: Sparkles,
};

export function CollectionCard({ collection, index = 0 }: CollectionCardProps) {
  const images = getImagesByCategory(collection.displayConfig.heroImageCategory);
  const displayImage = images.length > 0 ? images[0].path : 'https://images.unsplash.com/photo-1505298549+f47dff5f99b5?auto=format&fit=crop&w=900&q=80';
  const Icon = CollectionIconMap[collection.id] ?? ShoppingBag;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/collections/${collection.id}`}>
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
          {/* Background Image */}
          <div className="relative overflow-hidden h-72 bg-slate-950">
            <AdaptiveImage
              src={displayImage}
              alt={collection.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-br ${collection.displayConfig.primaryGradient} ${collection.displayConfig.secondaryGradient} opacity-40 group-hover:opacity-30 transition-opacity duration-300`}
            />
          </div>

          {/* Content */}
          <div className="relative bg-white/5 backdrop-blur-sm border-t border-white/10 px-6 py-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-white group-hover:text-white transition-colors">
                {collection.name}
              </h3>
            </div>
            <p className="text-sm text-slate-300 mb-4 line-clamp-2">
              {collection.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-3 text-sm font-semibold text-white transition group-hover:bg-white/15">
              <span>Shop {collection.name.split(' ')[0]}</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Product Count Badge */}
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
            {images.length} items
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
