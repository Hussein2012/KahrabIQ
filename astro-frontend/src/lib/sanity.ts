import { createClient, type SanityClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const isSanityConfigured = !!projectId;

export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
      apiVersion: '2024-01-01',
      useCdn: true,
      token: import.meta.env.SANITY_API_TOKEN,
    })
  : null;

export function urlFor(source: any) {
  if (!source || !sanityClient) return null;
  const builder = imageUrlBuilder(sanityClient);
  return builder.image(source);
}

export interface Product {
  _id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  price: number;
  currency: string;
  material?: string;
  beadCount?: number;
  image?: any;
  images?: any[];
  isFeatured: boolean;
  isNew: boolean;
  tags?: string[];
}

export interface Category {
  _id: string;
  nameAr: string;
  nameEn: string;
  slug: { current: string };
  descriptionAr?: string;
  descriptionEn?: string;
  icon?: string;
  sortOrder: number;
  items: Product[];
}

export interface SiteConfig {
  siteNameAr: string;
  siteNameEn: string;
  logo?: any;
  taglineAr?: string;
  taglineEn?: string;
  phone?: string;
  addressAr?: string;
  addressEn?: string;
  instagram?: string;
  facebook?: string;
  googleMapsLink?: string;
  openingHours?: { dayAr: string; dayEn: string; hours: string }[];
}

export async function getProducts(): Promise<Category[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(`
    *[_type == "category" && isVisible == true] | order(sortOrder asc) {
      _id,
      nameAr,
      nameEn,
      slug,
      descriptionAr,
      descriptionEn,
      icon,
      sortOrder,
      "items": *[_type == "product" && references(^._id) && isAvailable == true] | order(sortOrder asc) {
        _id,
        nameAr,
        nameEn,
        descriptionAr,
        descriptionEn,
        price,
        currency,
        material,
        beadCount,
        image,
        images,
        isFeatured,
        isNew,
        tags
      }
    }
  `);
}

export async function getCategories(): Promise<Category[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(`
    *[_type == "category" && isVisible == true] | order(sortOrder asc) {
      _id,
      nameAr,
      nameEn,
      slug,
      descriptionAr,
      descriptionEn,
      icon,
      sortOrder,
      "itemCount": count(*[_type == "product" && references(^._id) && isAvailable == true])
    }
  `);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch(`
    *[_type == "category" && slug.current == $slug && isVisible == true][0] {
      _id,
      nameAr,
      nameEn,
      slug,
      descriptionAr,
      descriptionEn,
      icon,
      sortOrder,
      "items": *[_type == "product" && references(^._id) && isAvailable == true] | order(sortOrder asc) {
        _id,
        nameAr,
        nameEn,
        descriptionAr,
        descriptionEn,
        price,
        currency,
        material,
        beadCount,
        image,
        images,
        isFeatured,
        isNew,
        tags
      }
    }
  `, { slug });
}

export async function getSiteConfig(): Promise<SiteConfig | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch(`
    *[_type == "siteConfig"][0] {
      siteNameAr,
      siteNameEn,
      logo,
      taglineAr,
      taglineEn,
      phone,
      addressAr,
      addressEn,
      instagram,
      facebook,
      googleMapsLink,
      openingHours
    }
  `);
}
