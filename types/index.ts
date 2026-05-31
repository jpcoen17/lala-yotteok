export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  spicyLevel?: 0 | 1 | 2 | 3;
  badge?: string;
  customizable?: boolean;
  featured?: boolean;
  subCategory?: string;
}

export type MenuCategory =
  | "tteokbokki"
  | "ttangkong"
  | "coffee"
  | "drinks"
  | "combo";

export interface PromoItem {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  code?: string;
  color: string;
  emoji: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  review: string;
  rating: number;
  item: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  span?: "normal" | "wide" | "tall";
}

export interface StoreInfo {
  name: string;
  address: string;
  hours: string;
  phone: string;
  mapUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
}

export interface DeliveryPlatform {
  id: string;
  name: string;
  logo: string;
  url: string;
  color: string;
}
