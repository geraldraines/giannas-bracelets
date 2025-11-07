'use client';

import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';

interface CartButtonProps {
  productId: string;
  productName: string;
  productPrice: string;
}

export default function CartButton({ productId, productName, productPrice }: CartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    
    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('giannas-cart') || '[]');
    
    // Check if product already in cart
    const existingItem = existingCart.find((item: any) => item.id === productId);
    
    if (existingItem) {
      // Increase quantity
      existingItem.quantity += 1;
    } else {
      // Add new item
      existingCart.push({
        id: productId,
        name: productName,
        price: productPrice,
        quantity: 1,
      });
    }
    
    // Save to localStorage
    localStorage.setItem('giannas-cart', JSON.stringify(existingCart));
    
    // Update cart count in header (trigger custom event)
    window.dispatchEvent(new CustomEvent('cart-updated'));
    
    setIsAdding(false);
    setAdded(true);
    
    // Reset "added" state after 2 seconds
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdding || added}
      className={`inline-flex items-center px-6 py-2 font-semibold rounded-full transition-all duration-300 text-sm ${
        added
          ? 'bg-green-500 text-white cursor-default'
          : isAdding
          ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
          : 'bg-gradient-to-r from-magenta to-lavender text-white hover:shadow-lg hover:scale-105'
      }`}
    >
      <ShoppingCart className="w-4 h-4 mr-2" />
      {added ? 'Added!' : isAdding ? 'Adding...' : 'Add to Cart'}
    </button>
  );
}

