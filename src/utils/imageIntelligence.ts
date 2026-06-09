import { ImageCategory, ImageMetadata } from '../types/product';

// Fashion-related keywords for intelligent categorization
const KEYWORDS = {
  [ImageCategory.WOMEN]: [
    'women', 'dress', 'dresses', 'skirt', 'blouse', 'top', 'tops', 'feminine', 'girl',
    'handbag', 'bag', 'purse', 'heels', 'heel', 'high heel', 'maxi', 'floral', 'silk',
    'satin', 'elegant', 'luxury', 'female', 'lady', 'ladies', 'woman'
  ],
  [ImageCategory.MEN]: [
    'men', 'male', 'shirt', 'suits', 'suit', 'trousers', 'pants', 'blazer', 'jacket',
    'formal', 'tie', 'bow tie', 'gentleman', 'professional', 'work', 'casual wear', 'guy',
    'man', 'boys', 'boy'
  ],
  [ImageCategory.KIDS]: [
    'kids', 'children', 'child', 'baby', 'toddler', 'boy', 'girl', 'playful', 'fun',
    'bright', 'colorful', 'school', 'cartoon', 'cute', 'playground', 'youth'
  ],
  [ImageCategory.FOOTWEAR]: [
    'shoes', 'shoe', 'sneaker', 'sneakers', 'boot', 'boots', 'sandal', 'sandals',
    'heel', 'heels', 'nike', 'adidas', 'jordan', 'chuck', 'converse', 'footwear',
    'calming mule', 'mule', 'clog', 'loafer', 'oxford', 'pump', 'pumps', 'running',
    'athletic', 'air'
  ],
  [ImageCategory.ACCESSORIES]: [
    'watch', 'watches', 'belt', 'belts', 'jewelry', 'jewel', 'necklace', 'bracelet',
    'rings', 'ring', 'earring', 'earrings', 'sunglasses', 'glasses', 'hat', 'cap',
    'scarf', 'scarves', 'clutch', 'wallet', 'accessory', 'accessories'
  ],
  [ImageCategory.LIFESTYLE]: [
    'lifestyle', 'model', 'fashion', 'style', 'premium', 'luxury', 'luxury fashion',
    'runway', 'lookbook', 'inspiration', 'aesthetic', 'editorial', 'photo shoot',
    'professional', 'collection', 'showcase', 'hero', 'banner', 'wall'
  ],
};

// Image filename patterns for better detection
const PATTERN_SCORES = {
  FOOTWEAR_PATTERNS: [
    /shoe|sneaker|boot|sandal|jordan|nike|adidas|mule|clog|heels?|calming/i,
  ],
  WOMEN_PATTERNS: [
    /dress|skirt|blouse|handbag|purse|bag|women|female|lady|girl|feminine|silk|satin|maxi/i,
  ],
  MEN_PATTERNS: [
    /men|shirt|suit|blazer|trousers|pants|tie|gentleman|formal|casual|professional/i,
  ],
  ACCESSORIES_PATTERNS: [
    /watch|belt|jewelry|necklace|bracelet|ring|earring|sunglasses|hat|cap|scarf|clutch/i,
  ],
  KIDS_PATTERNS: [
    /kids?|children|child|baby|toddler|school|playground|playful|youth|cute/i,
  ],
};

export function analyzeFilename(filename: string): {
  category: ImageCategory;
  confidence: number;
  tags: string[];
} {
  const lowerFilename = filename.toLowerCase();
  const categoryScores: { [key in ImageCategory]: number } = {
    [ImageCategory.WOMEN]: 0,
    [ImageCategory.MEN]: 0,
    [ImageCategory.KIDS]: 0,
    [ImageCategory.FOOTWEAR]: 0,
    [ImageCategory.ACCESSORIES]: 0,
    [ImageCategory.LIFESTYLE]: 0,
    [ImageCategory.FEATURED]: 0,
  };

  // Score based on keywords
  Object.entries(KEYWORDS).forEach(([category, keywords]) => {
    keywords.forEach((keyword) => {
      if (lowerFilename.includes(keyword)) {
        categoryScores[category as ImageCategory] += 1;
      }
    });
  });

  // Boost scores based on patterns
  if (PATTERN_SCORES.FOOTWEAR_PATTERNS.some(p => p.test(lowerFilename))) {
    categoryScores[ImageCategory.FOOTWEAR] += 3;
  }
  if (PATTERN_SCORES.WOMEN_PATTERNS.some(p => p.test(lowerFilename))) {
    categoryScores[ImageCategory.WOMEN] += 2;
  }
  if (PATTERN_SCORES.MEN_PATTERNS.some(p => p.test(lowerFilename))) {
    categoryScores[ImageCategory.MEN] += 2;
  }
  if (PATTERN_SCORES.ACCESSORIES_PATTERNS.some(p => p.test(lowerFilename))) {
    categoryScores[ImageCategory.ACCESSORIES] += 2;
  }
  if (PATTERN_SCORES.KIDS_PATTERNS.some(p => p.test(lowerFilename))) {
    categoryScores[ImageCategory.KIDS] += 2;
  }

  // Determine winning category
  let maxScore = 0;
  let winningCategory = ImageCategory.FEATURED;

  Object.entries(categoryScores).forEach(([category, score]) => {
    if (score > maxScore) {
      maxScore = score;
      winningCategory = category as ImageCategory;
    }
  });

  // Extract tags from filename
  const tags = extractTagsFromFilename(lowerFilename);

  // Calculate confidence (0-1)
  const confidence = Math.min(maxScore / 5, 1);

  return {
    category: winningCategory,
    confidence,
    tags,
  };
}

function extractTagsFromFilename(filename: string): string[] {
  const tags: Set<string> = new Set();
  
  Object.values(KEYWORDS).forEach((keywords) => {
    keywords.forEach((keyword) => {
      if (filename.includes(keyword) && keyword.length > 3) {
        tags.add(keyword);
      }
    });
  });

  return Array.from(tags);
}

export function isHeroQualityImage(filename: string): boolean {
  const lowerFilename = filename.toLowerCase();
  
  // Images that are likely to have premium/professional quality
  const heroIndicators = [
    'fashion', 'model', 'professional', 'lifestyle', 'collection',
    'lookbook', 'editorial', 'premium', 'luxury', 'hero', 'banner',
    'instagram', 'pinterest', 'runway', 'showcase', 'wall'
  ];

  const hasHeroIndicator = heroIndicators.some(indicator =>
    lowerFilename.includes(indicator)
  );

  // Avoid weak quality indicators
  const lowQualityIndicators = [
    'low', 'poor', 'bad', 'test', 'temp', 'backup', '.part',
    '.mp3', '.audio', 'song', 'music', 'video'
  ];

  const hasLowQualityIndicator = lowQualityIndicators.some(indicator =>
    lowerFilename.includes(indicator)
  );

  return hasHeroIndicator && !hasLowQualityIndicator;
}

export function categorizeImages(filenames: string[]): ImageMetadata[] {
  return filenames
    .filter(filename => {
      // Filter out non-image files
      const validExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
      const ext = filename.substring(filename.lastIndexOf('.')).toLowerCase();
      return validExtensions.includes(ext);
    })
    .map(filename => {
      const { category, confidence, tags } = analyzeFilename(filename);
      const isHeroQuality = isHeroQualityImage(filename);
      const alt = filename
        .replace(/[-_]/g, ' ')
        .replace(/\.(jpg|jpeg|png|webp|gif)$/i, '')
        .replace(/\b(\w)/g, (match) => match.toUpperCase());

      return {
        filename,
        path: `/img/${filename}`,
        category,
        confidence,
        isHeroQuality,
        tags,
        alt,
      };
    });
}

export function getHeroImages(images: ImageMetadata[], limit = 10): ImageMetadata[] {
  return images
    .filter(img => img.isHeroQuality)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, limit);
}

export function getImagesByCategory(
  images: ImageMetadata[],
  category: ImageCategory
): ImageMetadata[] {
  return images.filter(img => img.category === category);
}

export function groupImagesByCategory(images: ImageMetadata[]): Record<ImageCategory, ImageMetadata[]> {
  const grouped: Record<ImageCategory, ImageMetadata[]> = {
    [ImageCategory.WOMEN]: [],
    [ImageCategory.MEN]: [],
    [ImageCategory.KIDS]: [],
    [ImageCategory.FOOTWEAR]: [],
    [ImageCategory.ACCESSORIES]: [],
    [ImageCategory.LIFESTYLE]: [],
    [ImageCategory.FEATURED]: [],
  };

  images.forEach(img => {
    grouped[img.category].push(img);
  });

  return grouped;
}
