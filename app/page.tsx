"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-orange-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 via-orange-500 to-blue-600 bg-clip-text text-transparent">
                🌿 The Herbal World
              </span>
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

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 via-orange-500/20 to-blue-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-600 via-orange-500 to-blue-600 bg-clip-text text-transparent">
                Welcome to The Herbal World
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Discover the power of nature with our premium herbal products. 
              Ancient wisdom meets modern wellness for a healthier you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-full hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
              >
                Explore Products
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-full hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose <span className="text-green-600">The Herbal World</span>?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-green-500">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🌱</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-green-700">100% Natural</h3>
              <p className="text-gray-600">
                All our products are made from pure, organic herbs sourced from trusted farms worldwide.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-orange-500">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-orange-700">Expert Formulation</h3>
              <p className="text-gray-600">
                Our products are crafted by experienced herbalists using traditional recipes and modern science.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-blue-500">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-700">Quality Assured</h3>
              <p className="text-gray-600">
                Every product undergoes rigorous testing to ensure purity, potency, and safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 via-orange-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Your Wellness Journey Today
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of satisfied customers who have transformed their health naturally.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-green-700 font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg"
          >
            Get In Touch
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