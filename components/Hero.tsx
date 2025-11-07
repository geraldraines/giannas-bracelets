import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import SparkleEffect from './SparkleEffect';

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <SparkleEffect />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <div className="inline-block mb-6">
            <Sparkles className="w-12 h-12 text-magenta animate-float" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-gradient">
            Handmade with Love
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 font-body">
            Beautiful beaded bracelets made by Gianna, a creative 9-year-old entrepreneur
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-magenta to-lavender text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Shop Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-magenta font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-magenta"
            >
              Meet Gianna
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-pastel-pink rounded-full opacity-30 blur-3xl animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-pastel-purple rounded-full opacity-30 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pastel-blue rounded-full opacity-30 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
    </section>
  );
}

