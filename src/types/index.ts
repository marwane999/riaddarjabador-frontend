export interface Room {
  id: number;
  slug: string;
  name: string;
  name_en: string;
  description: string;
  description_en: string;
  surface: number;
  capacity: number;
  beds: string;
  price_low: number;
  price_high: number;
  currency: string;
  images: string[];
  amenities: string[];
  is_popular: boolean;
  has_baby_bed: boolean;
  order: number;
}

export interface Booking {
  id: string;
  room_id: number;
  room_name: string;
  check_in: string;
  check_out: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  guest_country: string;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  payment_intent?: string;
  created_at: string;
  special_requests?: string;
}

export interface Review {
  id: number;
  name: string;
  country: string;
  country_flag: string;
  rating: number;
  text: string;
  text_en?: string;
  photo?: string;
  date: string;
}

export interface Service {
  id: number;
  name: string;
  name_en: string;
  description: string;
  description_en: string;
  icon: string;
  price?: string;
  category: 'tour' | 'wellness' | 'food' | 'transport' | 'other';
}

export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
  caption_en?: string;
  category: 'rooms' | 'patio' | 'terrace' | 'restaurant' | 'details' | 'other';
  order: number;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  created_at: string;
  is_read: boolean;
}

export interface SiteSettings {
  hero_title: string;
  hero_title_en: string;
  hero_subtitle: string;
  hero_subtitle_en: string;
  vision_text: string;
  vision_text_en: string;
}
