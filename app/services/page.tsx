"use client";

import Link from "next/link";
import { useState } from "react";

export default function Services() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: "🌿",
      title: "Herbal Consultations",
      description: "Personalized wellness consultations with our expert herbalists to address your specific health concerns and goals.",
      color: "green"
    },
    {
      icon: "🍵",
      title: "Custom Tea Blends",
      description: "Bespoke herbal tea formulations crafted specifically for your needs using premium organic ingredients.",
      color: "orange"
    },
    {
      icon: "💊",
      title: "Natural Supplements",
      description: "High-quality herbal supplements and tinctures to support your health and wellness journey.",
      color: "blue"
    },
    {
      icon: "🧘",
      title: "Wellness Programs",
      description: "Comprehensive wellness programs combining herbal remedies with lifestyle guidance for optimal health.",
      color: "green"
    },
    {
      icon: "📚",
      title: "Educational Workshops",
      description: "Learn about herbal medicine, natural remedies, and holistic health through our interactive workshops.",
      color: "orange"
    },
    {
      icon: "🌱",
      title: "Garden Planning",
      description: "Expert guidance on creating your own medicinal herb garden at home for sustainable wellness.",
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
                Our Services
              </span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Discover our comprehensive range of herbal wellness services designed to nurture your body, mind, and spirit.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const colors = getColorClasses(service.color);
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border-t-4 hover:-translate-y-1"
                  style={{ borderColor: service.color === 'green' ? '#22c55e' : service.color === 'orange' ? '#f97316' : '#3b82f6' }}
                >
                  <div className={`w-16 h-16 ${colors.light} rounded-full flex items-center justify-center mb-6`}>
                    <span className="text-3xl">{service.icon}</span>
                  </div>
                  <h3 className={`text-xl font-bold mb-4 ${colors.text}`}>{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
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
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Contact us today to schedule a consultation or learn more about our services.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-green-700 font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg"
          >
            Book a Consultation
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