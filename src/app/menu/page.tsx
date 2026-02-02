'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Coffee, Cookie, Cake } from 'lucide-react'
import Link from 'next/link'

const menuCategories = [
  {
    id: 'signature',
    name: 'Signature Coffee',
    icon: Coffee,
    items: [
      { name: 'Es Kopi Latar', description: 'Espresso, Susu Rendah Lemak, Gula Aren', price: 'Rp 24k' },
      { name: 'Creamy Aren', description: 'Espresso, Foam Aren, Krim Vanilla', price: 'Rp 28k' },
      { name: 'Caramel Macchiato', description: 'Espresso, Foam Susu, Karamel', price: 'Rp 30k' },
      { name: 'Moccacino', description: 'Espresso, Cokelat, Foam Susu', price: 'Rp 26k' },
    ]
  },
  {
    id: 'manual',
    name: 'Manual Brew',
    icon: Coffee,
    items: [
      { name: 'V60', description: 'Single Origin, Manual Drip', price: 'Rp 28k' },
      { name: 'Japanese', description: 'Slow Drip, 8 Hours Extraction', price: 'Rp 35k' },
      { name: 'French Press', description: 'Full Body, Rich Flavor', price: 'Rp 26k' },
      { name: 'Cold Brew', description: '24 Hours Cold Extraction', price: 'Rp 24k' },
    ]
  },
  {
    id: 'non-coffee',
    name: 'Non-Coffee',
    icon: Cake,
    items: [
      { name: 'Matcha Latte', description: 'Pure Matcha Kyoto, Susu', price: 'Rp 30k' },
      { name: 'Hot Chocolate', description: 'Belgian Chocolate, Marshmallow', price: 'Rp 26k' },
      { name: 'Earl Grey Tea', description: 'Artisan Tea, Lemon', price: 'Rp 22k' },
      { name: 'Fresh Orange Juice', description: 'Freshly Squeezed Orange', price: 'Rp 20k' },
    ]
  },
  {
    id: 'snacks',
    name: 'Camilan/Snacks',
    icon: Cookie,
    items: [
      { name: 'Cireng Rujak', description: 'Cireng dengan Saus Rujak', price: 'Rp 18k' },
      { name: 'Pisang Bakar', description: 'Pisang dengan Keju & Madu', price: 'Rp 20k' },
      { name: 'Mix Platter', description: 'Aneka Camilan Pilihan', price: 'Rp 35k' },
      { name: 'French Fries', description: 'Kentang dengan Saus Pilihan', price: 'Rp 22k' },
    ]
  }
]

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('signature')

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10 md:px-8 md:py-16">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-surface-border warm-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-accent tracking-tighter font-heading">
              Latar Temu
            </Link>
            <Link 
              href="/"
              className="text-accent hover:text-accent/80 transition-colors font-body text-sm"
            >
              ← Kembali
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-heading tracking-tight">
              Menu <span className="text-accent">Andalan Kami</span>
            </h1>
            <p className="text-foreground-muted font-body max-w-2xl mx-auto">
              Pilihan terbaik untuk menemani hari-hari cozy kamu di Latar Temu.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {menuCategories.map((category) => {
              const Icon = category.icon
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-body text-sm font-semibold transition-all ${
                    activeCategory === category.id
                      ? 'bg-accent text-white'
                      : 'bg-surface border border-surface-border text-foreground hover:bg-accent hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  {category.name}
                </motion.button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {menuCategories
              .find(cat => cat.id === activeCategory)
              ?.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-surface border border-surface-border rounded-xl p-6 warm-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2 font-heading">
                        {item.name}
                      </h3>
                      <p className="text-foreground-muted font-body text-sm">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-accent font-bold font-heading text-lg">
                        {item.price}
                      </span>
                      <motion.a
                        href="https://wa.me/6289509264356"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-accent hover:text-accent/80 transition-colors"
                      >
                        <Coffee size={20} />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-surface/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-foreground font-heading">
              Tertarik untuk mencoba?
            </h2>
            <p className="text-foreground-muted font-body">
              Pesan sekarang dan nikmati menu favorit kamu di Latar Temu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://wa.me/6289509264356"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto bg-accent text-white py-3 px-8 rounded-full hover:bg-accent/90 transition-colors font-body text-sm font-semibold"
              >
                Order via WhatsApp
              </motion.a>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto"
              >
                <Link
                  href="/"
                  className="block w-full md:w-auto bg-accent text-white py-3 px-8 rounded-full hover:bg-accent/90 transition-colors font-body text-sm font-semibold text-center"
                >
                  Kembali ke Home
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
