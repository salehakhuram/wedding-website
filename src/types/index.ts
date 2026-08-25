export type Category = 'All' | 'Mehendi' | 'Baraat' | 'Walima' | 'Pre-Wedding' | 'Portraits' | 'Editorial';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  aspectRatio: string;
  featured: boolean;
  photographer: string;
}

export interface BookingData {
  id?: string;
  bookingRef?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventDate: string;
  eventType: string;
  location: string;
  packageName: string;
  addOns: string[];
  budgetRange: string;
  message?: string;
  status?: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  totalAmount?: number;
  depositAmount?: number;
  createdAt?: string;
}

export interface PackageData {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  price: number;
  deposit: number;
  duration: string;
  photosCount: string;
  includes: string[];
  popular: boolean;
}

export interface InquiryData {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status?: 'UNREAD' | 'READ' | 'REPLIED';
  createdAt?: string;
}
