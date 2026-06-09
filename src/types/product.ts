export type ProductCategory = 'Men' | 'Women' | 'Kids' | 'Shoes' | 'Accessories';

export type CollectionType = 'women' | 'men' | 'kids' | 'footwear' | 'accessories' | 'featured';

export enum ImageCategory {
  WOMEN = 'women',
  MEN = 'men',
  KIDS = 'kids',
  FOOTWEAR = 'footwear',
  ACCESSORIES = 'accessories',
  LIFESTYLE = 'lifestyle',
  FEATURED = 'featured',
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  gallery?: string[];
  price: number;
  description: string;
  colors: string[];
  sizes: string[];
  details: string[];
  available: boolean;
  collection?: CollectionType;
  tags?: string[];
}

export interface ImageMetadata {
  filename: string;
  path: string;
  category: ImageCategory;
  confidence: number;
  isHeroQuality: boolean;
  orientation?: 'landscape' | 'portrait' | 'square';
  alt: string;
  tags: string[];
}

export interface Collection {
  id: CollectionType;
  name: string;
  description: string;
  icon: string;
  displayConfig: CollectionDisplayConfig;
}

export interface CollectionDisplayConfig {
  primaryGradient: string;
  secondaryGradient: string;
  textColor: string;
  accentColor: string;
  heroImageCategory: ImageCategory;
  featured: boolean;
}
