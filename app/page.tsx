import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/lib/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      <Hero />
      
      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
              Featured Bracelets
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked favorites from Gianna&apos;s collection
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              href="/shop"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-magenta to-lavender text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              View All Bracelets
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-pastel-pink via-pastel-purple to-pastel-blue">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-6">
              Meet Gianna
            </h2>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              Hi! I&apos;m Gianna, and I&apos;m 9 years old. I love making beautiful bracelets 
              with colorful beads, sparkly charms, and personalized names. Each bracelet is 
              made with lots of love and creativity!
            </p>
            <Link
              href="/about"
              className="inline-flex items-center px-8 py-4 bg-white text-magenta font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-magenta"
            >
              Read My Story
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Shop Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-center text-gradient mb-12">
              Why Choose Gianna&apos;s Bracelets?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 rounded-2xl bg-pastel-pink/30">
                <div className="text-5xl mb-4">✨</div>
                <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                  Handmade with Love
                </h3>
                <p className="text-gray-600">
                  Each bracelet is carefully crafted by Gianna herself
                </p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-pastel-purple/30">
                <div className="text-5xl mb-4">🎨</div>
                <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                  Unique Designs
                </h3>
                <p className="text-gray-600">
                  Colorful, creative, and one-of-a-kind styles
                </p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-pastel-blue/30">
                <div className="text-5xl mb-4">💝</div>
                <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                  Perfect Gifts
                </h3>
                <p className="text-gray-600">
                  Great for birthdays, holidays, or just because!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
