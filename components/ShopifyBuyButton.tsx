'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, ShoppingCart } from 'lucide-react';

interface ShopifyBuyButtonProps {
  productId: string;
  productHandle?: string;
}

declare global {
  interface Window {
    ShopifyBuy?: {
      init: () => void;
      build: (config: {
        product: { id: string };
        buttonDestination: string;
        ui: {
          buttonText: string;
          buttonColor: string;
          buttonTextColor: string;
          buttonBorderRadius: string;
        };
      }) => void;
    };
  }
}

export default function ShopifyBuyButton({ productId, productHandle }: ShopifyBuyButtonProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);
  const storeUrl = process.env.NEXT_PUBLIC_SHOPIFY_STORE_URL || 'your-store.myshopify.com';

  useEffect(() => {
    // Only load script once
    if (scriptLoadedRef.current) {
      if (window.ShopifyBuy && buttonRef.current) {
        try {
          window.ShopifyBuy.build({
            product: {
              id: productId,
            },
            buttonDestination: 'checkout',
            ui: {
              buttonText: 'Add to Cart',
              buttonColor: '#FF6BB3',
              buttonTextColor: '#FFFFFF',
              buttonBorderRadius: '9999px',
            },
          });
          setIsLoading(false);
        } catch (err) {
          console.error('Error building Shopify Buy Button:', err);
          setError(true);
          setIsLoading(false);
        }
      }
      return;
    }

    // Load Shopify Buy Button script
    const script = document.createElement('script');
    script.src = `https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js`;
    script.async = true;
    
    script.onload = () => {
      scriptLoadedRef.current = true;
      if (window.ShopifyBuy && buttonRef.current) {
        try {
          window.ShopifyBuy.init();
          window.ShopifyBuy.build({
            product: {
              id: productId,
            },
            buttonDestination: 'checkout',
            ui: {
              buttonText: 'Add to Cart',
              buttonColor: '#FF6BB3',
              buttonTextColor: '#FFFFFF',
              buttonBorderRadius: '9999px',
            },
          });
          setIsLoading(false);
        } catch (err) {
          console.error('Error initializing Shopify Buy Button:', err);
          setError(true);
          setIsLoading(false);
        }
      }
    };

    script.onerror = () => {
      setError(true);
      setIsLoading(false);
    };

    // Check if script already exists
    const existingScript = document.querySelector('script[src*="buy-button-storefront"]');
    if (existingScript) {
      scriptLoadedRef.current = true;
      if (window.ShopifyBuy && buttonRef.current) {
        try {
          window.ShopifyBuy.build({
            product: {
              id: productId,
            },
            buttonDestination: 'checkout',
            ui: {
              buttonText: 'Add to Cart',
              buttonColor: '#FF6BB3',
              buttonTextColor: '#FFFFFF',
              buttonBorderRadius: '9999px',
            },
          });
          setIsLoading(false);
        } catch (err) {
          setError(true);
          setIsLoading(false);
        }
      }
    } else {
      document.body.appendChild(script);
    }

    return () => {
      // Don't remove script as it might be used by other buttons
    };
  }, [productId]);

  if (error) {
    const productUrl = productHandle 
      ? `https://${storeUrl}/products/${productHandle}`
      : `https://${storeUrl}/cart/${productId}:1`;
    
    return (
      <a
        href={productUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-magenta to-lavender text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 text-sm"
      >
        <ShoppingCart className="w-4 h-4 mr-2" />
        Buy Now
      </a>
    );
  }

  if (isLoading) {
    return (
      <button
        disabled
        className="inline-flex items-center px-6 py-2 bg-gray-300 text-gray-600 font-semibold rounded-full cursor-not-allowed"
      >
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        <span className="text-sm">Loading...</span>
      </button>
    );
  }

  return (
    <div ref={buttonRef} className="shopify-buy-button-wrapper" data-product-id={productId} />
  );
}

