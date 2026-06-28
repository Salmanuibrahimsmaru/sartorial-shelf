import { Product, Alteration } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Executive Wool Blazer',
    description: 'A timeless silhouette crafted from 100% Italian wool. Features a modern slim fit, notched lapels, and hand-finished buttonholes.',
    price: 595,
    category: 'Men',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-blazer-5ebade06-1782688191772.webp',
    fabrics: [
      { id: 'f1', name: 'Navy Wool', color: '#1a2a44' },
      { id: 'f2', name: 'Charcoal Grey', color: '#4a4a4a' },
      { id: 'f3', name: 'Midnight Black', color: '#000000' },
    ],
  },
  {
    id: '2',
    name: 'Silk Midi Dress',
    description: 'Elegant and effortless. This midi dress is cut from heavy sand-washed silk with a sophisticated drape and delicate spaghetti straps.',
    price: 450,
    category: 'Women',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-dress-a341ea0d-1782688193138.webp',
    fabrics: [
      { id: 'f4', name: 'Ivory Silk', color: '#f5f5f1' },
      { id: 'f5', name: 'Champagne', color: '#f7e7ce' },
      { id: 'f6', name: 'Emerald', color: '#046307' },
    ],
  },
  {
    id: '3',
    name: 'Fine Cotton Shirt',
    description: 'The foundation of any wardrobe. Made from ultra-soft Egyptian cotton with a refined spread collar and tailored fit.',
    price: 185,
    category: 'Unisex',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-shirt-66ce1cb5-1782688192269.webp',
    fabrics: [
      { id: 'f7', name: 'Optic White', color: '#ffffff' },
      { id: 'f8', name: 'Sky Blue', color: '#87ceeb' },
      { id: 'f9', name: 'Pink Pinpoint', color: '#ffc0cb' },
    ],
  },
  {
    id: '4',
    name: 'Classic Tailored Trousers',
    description: 'Sharply tailored from premium wool blend. Features a mid-rise, tapered leg, and hidden clasp closure for a clean finish.',
    price: 295,
    category: 'Men',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-trousers-4deedda0-1782688192144.webp',
    fabrics: [
      { id: 'f10', name: 'Anthracite', color: '#383e42' },
      { id: 'f11', name: 'Navy', color: '#000080' },
      { id: 'f12', name: 'Beige Chino', color: '#f5f5dc' },
    ],
  },
];

export const standardAlterations: Alteration[] = [
  { id: 'a1', name: 'Hem Adjustment', price: 25, description: 'Shorten or lengthen the hem for the perfect break.' },
  { id: 'a2', name: 'Waist Intake', price: 35, description: 'Take in the waist for a more contoured fit.' },
  { id: 'a3', name: 'Sleeve Shortening', price: 30, description: 'Adjust sleeve length to your exact wrist point.' },
  { id: 'a4', name: 'Shoulder Narrowing', price: 55, description: 'Bring in the shoulders for a sharper silhouette.' },
  { id: 'a5', name: 'Tapering', price: 40, description: 'Narrow the garment through the body or legs.' },
];
