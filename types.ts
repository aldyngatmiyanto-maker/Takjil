
export interface TakjilItem {
  id: string;
  name: string;
  price: number;
  stock: number;
  sellerName: string;
  sellerWhatsapp: string;
  category: string;
  imageUrl?: string;
  description?: string;
  createdAt: number;
}

export interface Order {
  buyerName: string;
  buyerWhatsapp: string;
  quantity: number;
  notes?: string;
}

export type AppView = 'home' | 'buy' | 'sell';

export const CATEGORIES = [
  'Minuman Segar',
  'Kue Tradisional',
  'Gorengan',
  'Makanan Berat',
  'Kurma & Manisan'
];
