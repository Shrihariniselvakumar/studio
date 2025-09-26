import { PlaceHolderImages } from './placeholder-images';
import type { Product } from '@/app/types';

const productDetails = [
  { id: 'product-1', name: 'Wireless Headphones', price: 99.99 },
  { id: 'product-2', name: 'Smartwatch', price: 199.99 },
  { id: 'product-3', name: 'DSLR Camera', price: 699.99 },
  { id: 'product-4', name: 'Travel Backpack', price: 79.99 },
  { id: 'product-5', name: 'Steel Water Bottle', price: 24.99 },
  { id: 'product-6', name: 'Bluetooth Speaker', price: 49.99 },
  { id: 'product-7', name: 'Leather Notebook', price: 19.99 },
  { id: 'product-8', name: 'Artisan Coffee Beans', price: 29.99 },
];

export const products: Product[] = productDetails.map(p => {
  const placeholder = PlaceHolderImages.find(img => img.id === p.id);
  if (!placeholder) {
    throw new Error(`Placeholder image not found for product id: ${p.id}`);
  }
  return {
    ...p,
    image: placeholder.imageUrl,
    imageHint: placeholder.imageHint,
  };
});
