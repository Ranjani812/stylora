import { Garment, Category } from './types';

export const COLLECTIONS: Garment[] = [
  {
    id: '1',
    name: 'Midnight Velvet Gown',
    category: Category.DRESS,
    price: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop',
    description: 'A floor-length velvet gown in deep midnight blue, featuring a subtle side slit and elegant draping.'
  },
  {
    id: '2',
    name: 'Champagne Silk Slip',
    category: Category.DRESS,
    price: 850,
    imageUrl: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop',
    description: 'Minimalist champagne-toned silk slip dress with delicate spaghetti straps and a bias-cut finish.'
  },
  {
    id: '3',
    name: 'Signature Silk Tee',
    category: Category.TSHIRT,
    price: 240,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    description: 'The definitive luxury tee. Crafted from heavy-weight silk jersey for a crisp, structured fit.'
  },
  {
    id: '4',
    name: 'Atelier Graphic Tee',
    category: Category.TSHIRT,
    price: 310,
    imageUrl: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop',
    description: 'High-contrast monochrome graphic tee featuring the archival Atelier logo.'
  },
  {
    id: '5',
    name: 'Ivory Modal Tee',
    category: Category.TSHIRT,
    price: 195,
    imageUrl: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800&auto=format&fit=crop',
    description: 'Ultra-soft modal blend t-shirt in bone ivory, designed for effortless layering.'
  },
  {
    id: '6',
    name: 'Crimson Satin Cocktail',
    category: Category.DRESS,
    price: 920,
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop',
    description: 'A vibrant crimson satin dress with ruffled details, perfect for evening soirées.'
  }
];

export const SAMPLE_SILHOUETTES = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop'
];
