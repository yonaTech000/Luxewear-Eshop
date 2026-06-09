import { ImageCategory, ImageMetadata } from '../types/product';

const IMAGE_CATALOG: ImageMetadata[] = [
  {
    filename: 'collection.png',
    path: '/img/collection.png',
    category: ImageCategory.LIFESTYLE,
    confidence: 1,
    isHeroQuality: true,
    alt: 'Premium curated fashion streetwear collection',
    tags: ['collection', 'lifestyle', 'premium'],
  },
  {
    filename: 'wall.png',
    path: '/img/wall.png',
    category: ImageCategory.LIFESTYLE,
    confidence: 1,
    isHeroQuality: true,
    alt: 'Editorial fashion moodboard with premium styling',
    tags: ['moodboard', 'editorial', 'lifestyle'],
  },
  {
    filename: 'kidswear.jpeg',
    path: '/img/kidswear.jpeg',
    category: ImageCategory.KIDS,
    confidence: 0.95,
    isHeroQuality: true,
    alt: 'Playful kids fashion imagery with a bright premium feel',
    tags: ['kids', 'wear', 'playful'],
  },
  {
    filename: 'kids-girls-shoes.jpeg',
    path: '/img/kids-girls-shoes.jpeg',
    category: ImageCategory.KIDS,
    confidence: 0.8,
    isHeroQuality: false,
    alt: 'Premium kids shoes display for a youthful collection',
    tags: ['kids', 'shoes', 'sneakers'],
  },
  {
    filename: 'accessories.jpeg',
    path: '/img/accessories.jpeg',
    category: ImageCategory.ACCESSORIES,
    confidence: 0.95,
    isHeroQuality: true,
    alt: 'Luxury accessories flat lay with refined jewelry',
    tags: ['accessories', 'jewelry', 'luxury'],
  },
  {
    filename: 'footwear.jpeg',
    path: '/img/footwear.jpeg',
    category: ImageCategory.FOOTWEAR,
    confidence: 0.95,
    isHeroQuality: true,
    alt: 'Premium footwear marketing image with sneaker focus',
    tags: ['footwear', 'shoes', 'sneakers'],
  },
  {
    filename: 'women-denim.jpeg',
    path: '/img/women-denim.jpeg',
    category: ImageCategory.WOMEN,
    confidence: 0.9,
    isHeroQuality: true,
    alt: 'Women’s denim fashion product shot with a premium finish',
    tags: ['women', 'denim', 'fashion'],
  },
  {
    filename: 'New Clarks Women-wallabees.jpeg',
    path: '/img/New Clarks Women-wallabees.jpeg',
    category: ImageCategory.WOMEN,
    confidence: 0.85,
    isHeroQuality: true,
    alt: 'Women’s wallabees footwear product display',
    tags: ['women', 'footwear', 'shoes'],
  },
  {
    filename: 'Black-Calm-Mule.jpeg',
    path: '/img/Black-Calm-Mule.jpeg',
    category: ImageCategory.FOOTWEAR,
    confidence: 0.85,
    isHeroQuality: true,
    alt: 'Black premium mule footwear on a clean background',
    tags: ['shoes', 'mule', 'footwear'],
  },
  {
    filename: 'Air-Jordan-4.jpeg',
    path: '/img/Air-Jordan-4.jpeg',
    category: ImageCategory.FOOTWEAR,
    confidence: 0.8,
    isHeroQuality: true,
    alt: 'Featured sneaker image for premium footwear collection',
    tags: ['air jordan', 'sneaker', 'footwear'],
  },
  {
    filename: 'Jupe-tennis-skirt.jpeg',
    path: '/img/Jupe-tennis-skirt.jpeg',
    category: ImageCategory.WOMEN,
    confidence: 0.75,
    isHeroQuality: false,
    alt: 'Tennis skirt product image for women’s premium collection',
    tags: ['skirt', 'women', 'tennis'],
  },
  {
    filename: 'Tennis-Skirt.jpeg',
    path: '/img/Tennis-Skirt.jpeg',
    category: ImageCategory.WOMEN,
    confidence: 0.75,
    isHeroQuality: false,
    alt: 'White premium tennis skirt product display',
    tags: ['skirt', 'women', 'tennis'],
  },
  {
    filename: 'tennis-skirt2.jpeg',
    path: '/img/tennis-skirt2.jpeg',
    category: ImageCategory.WOMEN,
    confidence: 0.7,
    isHeroQuality: false,
    alt: 'Contemporary tennis skirt styling for women',
    tags: ['women', 'skirt', 'sportswear'],
  },
  {
    filename: 'kids-shoe.jpeg',
    path: '/img/kids-shoe.jpeg',
    category: ImageCategory.KIDS,
    confidence: 0.75,
    isHeroQuality: false,
    alt: 'Kids footwear image for a youthful collection',
    tags: ['kids', 'shoe', 'footwear'],
  },
  {
    filename: 'girl-jersey.jpeg',
    path: '/img/girl-jersey.jpeg',
    category: ImageCategory.WOMEN,
    confidence: 0.7,
    isHeroQuality: false,
    alt: 'Streetwear jersey styling for women’s collection',
    tags: ['women', 'jersey', 'streetwear'],
  },
  {
    filename: 'spider-man-jeans.jpeg',
    path: '/img/spider-man-jeans.jpeg',
    category: ImageCategory.MEN,
    confidence: 0.7,
    isHeroQuality: false,
    alt: 'Graphic premium denim jeans for men’s streetwear',
    tags: ['men', 'jeans', 'graphic'],
  },
];

export function getAllImages(): ImageMetadata[] {
  return IMAGE_CATALOG;
}

export function getHeroImagesList(limit = 10): ImageMetadata[] {
  return IMAGE_CATALOG.filter((image) => image.isHeroQuality)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, limit);
}

export function getImagesByCategory(category: ImageCategory): ImageMetadata[] {
  return IMAGE_CATALOG.filter((image) => image.category === category);
}

export function getCollectionSlideImages(category: ImageCategory, limit = 4): ImageMetadata[] {
  return IMAGE_CATALOG.filter((image) => image.category === category)
    .sort((a, b) => {
      if (a.isHeroQuality === b.isHeroQuality) {
        return b.confidence - a.confidence;
      }
      return a.isHeroQuality ? -1 : 1;
    })
    .slice(0, limit);
}

export function getImageStats() {
  const allImages = getAllImages();
  const byCategory = allImages.reduce((acc, image) => {
    acc[image.category] = (acc[image.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    total: allImages.length,
    byCategory,
    heroQualityCount: getHeroImagesList().length,
  };
}
