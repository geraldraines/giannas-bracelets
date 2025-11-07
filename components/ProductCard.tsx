'use client';

import Image from 'next/image';
import CartButton from './CartButton';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  shopifyProductId: string;
  colorTheme?: 'pink' | 'purple' | 'blue' | 'green' | 'peach' | 'yellow';
  hasCharm?: boolean;
  isPersonalized?: boolean;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const colorClasses = {
    pink: 'border-soft-pink bg-pastel-pink',
    purple: 'border-soft-purple bg-pastel-purple',
    blue: 'border-soft-blue bg-pastel-blue',
    green: 'border-soft-green bg-pastel-green',
    peach: 'border-pastel-peach bg-pastel-peach',
    yellow: 'border-pastel-yellow bg-pastel-yellow',
  };

  const borderColor = product.colorTheme ? colorClasses[product.colorTheme] : 'border-gray-200 bg-white';

  return (
    <div className={`group relative bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${borderColor} card-hover`}>
      {/* Product Image */}
      <div className="relative h-64 w-full overflow-hidden">
        {/* On-theme background gradient based on color theme */}
        <div className={`absolute inset-0 ${
          product.colorTheme === 'pink' ? 'bg-gradient-to-br from-pink-50 via-pink-100 to-rose-100' :
          product.colorTheme === 'purple' ? 'bg-gradient-to-br from-purple-50 via-purple-100 to-violet-100' :
          product.colorTheme === 'blue' ? 'bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-100' :
          product.colorTheme === 'green' ? 'bg-gradient-to-br from-green-50 via-emerald-100 to-teal-100' :
          product.colorTheme === 'peach' ? 'bg-gradient-to-br from-orange-50 via-amber-100 to-yellow-100' :
          product.colorTheme === 'yellow' ? 'bg-gradient-to-br from-yellow-50 via-amber-100 to-orange-100' :
          'bg-gradient-to-br from-pastel-pink via-pastel-purple to-pastel-blue'
        }`} />
        
        {/* Image container with padding to highlight bracelet */}
        <div className="relative h-full w-full flex items-center justify-center p-8">
          {product.image ? (
            <div className="relative w-full h-full max-w-[200px] max-h-[200px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-lg"
                sizes="(max-width: 768px) 200px, 200px"
              />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <span className="text-6xl">✨</span>
            </div>
          )}
        </div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isPersonalized && (
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-magenta text-xs font-semibold rounded-full">
              Personalized
            </span>
          )}
          {product.hasCharm && (
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-lavender text-xs font-semibold rounded-full">
              ✨ Charm
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-gray-800 mb-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Price and Buy Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-magenta">
            {product.price}
          </span>
          <CartButton 
            productId={product.id} 
            productName={product.name} 
            productPrice={product.price} 
          />
        </div>
      </div>
    </div>
  );
}

