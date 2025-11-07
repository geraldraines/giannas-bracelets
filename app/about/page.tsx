import Image from 'next/image';
import { Heart, Sparkles, Gift, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block mb-6">
            <Sparkles className="w-16 h-16 text-magenta animate-float" />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gradient mb-6">
            Meet Gianna
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            A creative 9-year-old entrepreneur making beautiful bracelets with love
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
            <div className="flex items-center mb-6">
              <Heart className="w-8 h-8 text-magenta mr-3" />
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800">
                My Story
              </h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p className="text-lg leading-relaxed">
                Hi! I&apos;m Gianna, and I&apos;m 9 years old. I started making bracelets 
                because I love being creative and making beautiful things with my hands!
              </p>
              <p className="text-lg leading-relaxed">
                My favorite part is choosing the colors and beads for each bracelet. 
                I love using pastel colors like pink, purple, blue, and green. Sometimes 
                I add special charms like butterflies, four-leaf clovers, or evil eyes 
                to make them extra special!
              </p>
              <p className="text-lg leading-relaxed">
                I also make personalized bracelets with names on them. It&apos;s so fun 
                to see someone&apos;s face light up when they see their name on a bracelet 
                I made just for them!
              </p>
              <p className="text-lg leading-relaxed">
                Each bracelet takes time and care to make. I want every bracelet to be 
                perfect and beautiful, just like the person who will wear it!
              </p>
            </div>
          </div>

          {/* Photo Section Placeholder */}
          <div className="bg-gradient-to-br from-pastel-pink to-pastel-purple rounded-3xl p-8 md:p-12 mb-8">
            <h2 className="text-3xl font-display font-bold text-gray-800 mb-6 text-center">
              Making Magic Happen
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-6xl mb-4">🎨</div>
                <p className="text-gray-700">
                  Choosing the perfect beads and colors
                </p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-6xl mb-4">✨</div>
                <p className="text-gray-700">
                  Adding special charms and details
                </p>
              </div>
            </div>
            <p className="text-center text-gray-700 mt-6 text-sm">
              (Photos of Gianna making bracelets will be added here)
            </p>
          </div>

          {/* Mission Section */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
            <div className="flex items-center mb-6">
              <Star className="w-8 h-8 text-lavender mr-3" />
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800">
                My Mission
              </h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              I want to spread joy and happiness through my bracelets. Every bracelet 
              I make is a little piece of my creativity and love, and I hope it brings 
              a smile to whoever wears it!
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              My dream is to keep making beautiful bracelets and maybe one day have my 
              own little shop where people can come and see all my creations!
            </p>
          </div>

          {/* Parent Note */}
          <div className="bg-gradient-to-br from-pastel-blue to-pastel-green rounded-3xl shadow-xl p-8 md:p-12">
            <div className="flex items-center mb-6">
              <Gift className="w-8 h-8 text-sky mr-3" />
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800">
                A Note for Parents
              </h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p className="text-lg leading-relaxed">
                Thank you for supporting Gianna&apos;s creative journey! All bracelets 
                are handmade with care and attention to detail. We use high-quality, 
                child-safe materials including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-lg">
                <li>Non-toxic, lead-free beads</li>
                <li>Durable elastic cord suitable for children</li>
                <li>Safe, nickel-free metal charms</li>
                <li>Age-appropriate designs</li>
              </ul>
              <p className="text-lg leading-relaxed mt-4">
                Each bracelet is inspected for quality before shipping. If you have any 
                questions or need a custom order, please don&apos;t hesitate to reach out!
              </p>
              <p className="text-lg leading-relaxed font-semibold text-gray-800 mt-6">
                All payments are securely processed through Shopify, ensuring a safe 
                shopping experience for everyone.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <a
            href="/shop"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-magenta to-lavender text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg"
          >
            Shop Gianna&apos;s Bracelets
          </a>
        </div>
      </div>
    </div>
  );
}

