export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Men' | 'Women' | 'Unisex';
  image: string;
  fabrics: Fabric[];
}

export interface Fabric {
  id: string;
  name: string;
  color: string;
  image?: string;
}

export interface Alteration {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  image: string;
  basePrice: number;
  selectedSize: string;
  selectedFabric: Fabric;
  alterations: Alteration[];
  totalPrice: number;
}

export interface UserMeasurements {
  neck?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  sleeve?: number;
  inseam?: number;
  unit: 'cm' | 'in';
}
