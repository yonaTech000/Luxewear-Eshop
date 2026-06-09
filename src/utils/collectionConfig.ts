import { Collection, CollectionType, ImageCategory } from '../types/product';

export const COLLECTIONS: Record<CollectionType, Collection> = {
  women: {
    id: 'women',
    name: 'Women\'s Fashion',
    description: 'Explore our stunning collection of women\'s clothing, dresses, accessories, and more.',
    icon: 'shopping-bag',
    displayConfig: {
      primaryGradient: 'from-pink-600',
      secondaryGradient: 'to-rose-500',
      textColor: 'text-pink-600',
      accentColor: 'bg-pink-100',
      heroImageCategory: ImageCategory.WOMEN,
      featured: true,
    },
  },
  men: {
    id: 'men',
    name: 'Men\'s Fashion',
    description: 'Discover premium men\'s clothing including shirts, blazers, trousers, and sophisticated accessories.',
    icon: 'shirt',
    displayConfig: {
      primaryGradient: 'from-slate-700',
      secondaryGradient: 'to-slate-600',
      textColor: 'text-slate-700',
      accentColor: 'bg-slate-100',
      heroImageCategory: ImageCategory.MEN,
      featured: true,
    },
  },
  kids: {
    id: 'kids',
    name: 'Kids\' Fashion',
    description: 'Bright, playful, and comfortable clothing for children and teenagers.',
    icon: 'users',
    displayConfig: {
      primaryGradient: 'from-yellow-400',
      secondaryGradient: 'to-orange-400',
      textColor: 'text-yellow-600',
      accentColor: 'bg-yellow-100',
      heroImageCategory: ImageCategory.KIDS,
      featured: true,
    },
  },
  footwear: {
    id: 'footwear',
    name: 'Footwear',
    description: 'Premium sneakers, boots, heels, and shoes for every occasion.',
    icon: 'package',
    displayConfig: {
      primaryGradient: 'from-indigo-600',
      secondaryGradient: 'to-purple-500',
      textColor: 'text-indigo-600',
      accentColor: 'bg-indigo-100',
      heroImageCategory: ImageCategory.FOOTWEAR,
      featured: true,
    },
  },
  accessories: {
    id: 'accessories',
    name: 'Accessories',
    description: 'Luxury watches, bags, jewelry, and accessories to complete your look.',
    icon: 'watch',
    displayConfig: {
      primaryGradient: 'from-amber-600',
      secondaryGradient: 'to-yellow-500',
      textColor: 'text-amber-600',
      accentColor: 'bg-amber-100',
      heroImageCategory: ImageCategory.ACCESSORIES,
      featured: true,
    },
  },
  featured: {
    id: 'featured',
    name: 'Featured Collection',
    description: 'Curated selection of our finest fashion pieces and lifestyle essentials.',
    icon: 'sparkles',
    displayConfig: {
      primaryGradient: 'from-emerald-600',
      secondaryGradient: 'to-green-500',
      textColor: 'text-emerald-600',
      accentColor: 'bg-emerald-100',
      heroImageCategory: ImageCategory.FEATURED,
      featured: true,
    },
  },
};

export function getCollectionByType(type: CollectionType): Collection {
  return COLLECTIONS[type];
}

export function getAllCollections(): Collection[] {
  return Object.values(COLLECTIONS);
}

export function getFeaturedCollections(): Collection[] {
  return Object.values(COLLECTIONS).filter(c => c.displayConfig.featured);
}
