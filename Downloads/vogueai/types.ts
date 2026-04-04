export enum Category {
  DRESS = 'DRESS',
  TSHIRT = 'T-SHIRT',
  JACKET = 'JACKET',
  PANTS = 'PANTS'
}

export interface Garment {
  id: string;
  name: string;
  category: Category;
  price: number;
  imageUrl: string;
  description: string;
}

export interface UserSession {
  silhouetteImage?: string; // base64
  selectedGarment?: Garment;
  bag: Garment[];
}

export type FittingStep = 'HOME' | 'COLLECTION' | 'UPLOAD' | 'FITTING' | 'RESULT';
