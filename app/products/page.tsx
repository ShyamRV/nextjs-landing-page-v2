"use client";

import Link from "next/link";
import { useState } from "react";

export default function Products() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Organic Ashwagandha",
      category: "Supplements",
      price: "$29.99",
      description: "Premium ashwagandha root powder for stress relief and vitality.",
      icon: "🌿",
      color: "green"
    },
    {
      id: 2,
      name: "Turmeric Curcumin Complex",
      category: "Supplements",
      price: "$34.99",
      description: "Powerful anti-inflammatory formula with black pepper for absorption.",
      icon: "✨",
      color: "orange"
    },
    {
      id: 3,
      name: "Chamomile Sleep Tea",
      category: "Teas",
      price: "$18.99",
      description: "Soothing chamomile blend for restful sleep and relaxation.",
      icon: "🍵",
      color: "blue"
    },
    {
      id: 4,
      name: "Immune Boost Elixir",
      category: "Tinctures",
      price: "$42.99",
      description: "Potent immune-supporting herbal blend with elderberry and echinacea.",
      icon: "🛡️",
      color: "green"
    },
    {
      id: 5,
      name: "Digestive Harmony",
      category: "Supplements",
      price: "$27.99",
      description: "Gentle herbal formula for healthy digestion and gut health.",
      icon: "🌱",
      color: "orange"
    },
    {
      id: 6,
      name: "Energy Vitality Blend",
      category: "Teas",
      price: "$22.99",
      description: "Energizing herbal tea with ginseng and green tea for natural energy.",
      icon: "⚡",
      color: "blue"
    },
    {
      id: 7,
      name: "Skin Glow Serum",
      category: "Topicals",
      price: "$49.99",
      description: "Herbal-infused serum for radiant, healthy-looking skin.",
      icon: "✨",
      color: "green"
    },
    {
      id: 8,
      name: "Stress Relief Tincture",
      category: "Tinctures",
      price: "$36.99",
      description: "Calming herbal extract to promote relaxation and mental clarity.",
      icon: "🧘",
      color: "orange"
    },
    {
      id: 9,
      name: "Joint Support Formula",
      category: "Supplements",
      price: "$39.99",
      description: "Herbal blend for healthy joints and mobility.",
      icon: "🦴",
      color: "blue"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: {
        bg: "from-green-500 to-green-600",
        text: "text-green-700",
        border: "border-green-500",
        light: "bg-green-100"
      },
      orange: {
        bg: "from-orange-500 to-orange-600",
        text: "text-orange-700",
        border: "border-orange-500",
        light: "bg-orange-100"
      },
      blue: {
        bg: "from-blue-500 to-blue-600",
        text: "text-blue-700",
        border: "border-blue-500",
        light: "bg-blue-100"
      }
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-orange-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-green-600 via-orange-500 to-blue-600 bg-clip-text text-transparent">
                🌿 The Herbal World
              </Link>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-green-700 hover:text-green-900 font-medium transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-orange-700 hover:text-orange-900 font-medium transition-colors">
                Services
              </Link>
              <Link href="/products" className="text-blue-700 hover:text-blue-900 font-medium transition-colors">
                Products
              </Link>
              <Link href="/contact" className="text-green-700 hover:text-green-900 font-medium transition-colors">
                Contact Us
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <Link href="/" className="block py-2 text-green-700 hover:text-green-900 font-medium">
                Home
              </Link>
              <Link href="/services" className="block py-2 text-orange-700 hover:text-orange-900 font-medium">
                Services
              </Link>
              <Link href="/products" className="block py-2 text-blue-700 hover:text-blue-900 font-medium">
                Products
              </Link>
              <Link href="/contact" className="block py-2 text-green-700 hover:text-green-900 font-medium">
                Contact Us
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Header Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 via-orange-500/20 to-blue-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-600 via-orange-500 to-blue-600 bg-clip-text text-transparent">
                Our Products
              </span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Explore our carefully curated selection of premium herbal products for your wellness journey.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const colors = getColorClasses(product.color);
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className={`h-48 bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
                    <span className="text-6xl">{product.icon}</span>
                  </div>
                  <div className="p-6">
                    <span className={`text-sm font-semibold ${colors.text} uppercase tracking-wide`}>
                      {product.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 mt-2 mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                      <button className={`px-6 py-2 bg-gradient-to-r ${colors.bg} text-white font-semibold rounded-full hover:opacity-90 transition-opacity`}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 via-orange-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need Help Choosing?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Our herbal experts are here to help you find the perfect products for your needs.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-green-700 font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg"
          >
            Get Expert Advice
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-green-400 via-orange-400 to-blue-400 bg-clip-text text-transparent">
                🌿 The Herbal World
              </h3>
              <p className="text-gray-400">
                Your trusted partner in natural wellness and herbal solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-green-400">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
                <li><Link href="/products" className="text-gray-400 hover:text-white transition-colors">Products</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-orange-400">Services</h4>
              <ul className="space-y-2">
                <li className="text-gray-400">Herbal Consultations</li>
                <li className="text-gray-400">Custom Blends</li>
                <li className="text-gray-400">Wellness Programs</li>
                <li className="text-gray-400">Workshops</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-blue-400">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📍 123 Herbal Lane</li>
                <li>📞 +1 (555) 123-4567</li>
                <li>✉️ info@theherbalworld.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; 2024 The Herbal World. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}