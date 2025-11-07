'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, filterProducts } from '@/lib/products';
import { Filter, X } from 'lucide-react';

export default function ShopPage() {
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [showCharmOnly, setShowCharmOnly] = useState<boolean>(false);
  const [showPersonalizedOnly, setShowPersonalizedOnly] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const colorThemes = ['all', 'pink', 'purple', 'blue', 'green', 'peach', 'yellow'];
  
  const filteredProducts = products.filter(product => {
    if (selectedColor !== 'all' && product.colorTheme !== selectedColor) {
      return false;
    }
    if (showCharmOnly && !product.hasCharm) {
      return false;
    }
    if (showPersonalizedOnly && !product.isPersonalized) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gradient mb-4">
            Shop All Bracelets
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our complete collection of handmade beaded bracelets
          </p>
        </div>

        {/* Filters - Mobile Toggle */}
        <div className="md:hidden mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
          >
            <Filter className="w-5 h-5" />
            <span className="font-semibold">Filters</span>
            {showFilters && <X className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`md:w-64 ${showFilters ? 'block' : 'hidden'} md:block`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="font-display text-xl font-bold text-gray-800 mb-6">
                Filter By
              </h2>

              {/* Color Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">Color Theme</h3>
                <div className="space-y-2">
                  {colorThemes.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        selectedColor === color
                          ? 'bg-gradient-to-r from-magenta to-lavender text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {color === 'all' ? 'All Colors' : color.charAt(0).toUpperCase() + color.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Charm Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">Features</h3>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showCharmOnly}
                    onChange={(e) => setShowCharmOnly(e.target.checked)}
                    className="w-5 h-5 text-magenta rounded focus:ring-magenta"
                  />
                  <span className="text-gray-700">Has Charm</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer mt-2">
                  <input
                    type="checkbox"
                    checked={showPersonalizedOnly}
                    onChange={(e) => setShowPersonalizedOnly(e.target.checked)}
                    className="w-5 h-5 text-magenta rounded focus:ring-magenta"
                  />
                  <span className="text-gray-700">Personalized</span>
                </label>
              </div>

              {/* Clear Filters */}
              {(selectedColor !== 'all' || showCharmOnly || showPersonalizedOnly) && (
                <button
                  onClick={() => {
                    setSelectedColor('all');
                    setShowCharmOnly(false);
                    setShowPersonalizedOnly(false);
                  }}
                  className="w-full px-4 py-2 text-gray-600 hover:text-magenta transition-colors text-sm"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-4 text-gray-600">
              Showing {filteredProducts.length} bracelet{filteredProducts.length !== 1 ? 's' : ''}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg mb-4">No bracelets found matching your filters.</p>
                <button
                  onClick={() => {
                    setSelectedColor('all');
                    setShowCharmOnly(false);
                    setShowPersonalizedOnly(false);
                  }}
                  className="px-6 py-2 bg-gradient-to-r from-magenta to-lavender text-white font-semibold rounded-full hover:shadow-lg transition-all"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

