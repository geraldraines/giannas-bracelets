// Shopify configuration and utilities

export const SHOPIFY_STORE_URL = process.env.NEXT_PUBLIC_SHOPIFY_STORE_URL || 'your-store.myshopify.com';

export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  shopifyProductId: string;
  colorTheme?: 'pink' | 'purple' | 'blue' | 'green' | 'peach' | 'yellow';
  hasCharm?: boolean;
  isPersonalized?: boolean;
}

// Example product data structure
// In production, this would come from Shopify API or a CMS
export const sampleProducts: ShopifyProduct[] = [
  {
    id: '1',
    title: 'Lucky Charm Bracelet',
    description: 'Personalized "LUCKY" bracelet with four-leaf clover charm',
    price: '$12.99',
    image: '/images/lucky-bracelet.jpg',
    shopifyProductId: '1234567890',
    colorTheme: 'pink',
    hasCharm: true,
    isPersonalized: true,
  },
  // Add more products as needed
];

