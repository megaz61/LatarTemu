'use client'

import { motion } from 'framer-motion'
import { Coffee } from 'lucide-react'
import Image from 'next/image'

const menuItems = [
  {
    name: "Es Kopi Latar",
    description: "Espresso, Susu Rendah Lemak, Gula Aren",
    price: "Rp 24k",
    image: "/menu/kopi.png"
  },
  {
    name: "Creamy Aren",
    description: "Espresso, Foam Aren, Krim Vanilla",
    price: "Rp 28k",
    image: "/menu/creamy.png"
  },
  {
    name: "Matcha Hangat",
    description: "Pure Matcha Kyoto, Susu Hangat",
    price: "Rp 30k",
    image: "/menu/matcha.png"
  }
]

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-20 bg-surface/50 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading tracking-tight">
            Menu <span className="text-accent">Andalan</span>
          </h2>
          <p className="text-foreground-muted font-body max-w-2xl mx-auto">
            Pilihan favorit yang selalu bikin kamu balik lagi.
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-surface border border-surface-border rounded-xl overflow-hidden group cursor-pointer warm-shadow"
            >

              {/* IMAGE */}
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  priority={index === 0}
                />

                {/* overlay cozy */}
                <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-transparent"></div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 font-heading">
                  {item.name}
                </h3>

                <p className="text-foreground-muted text-sm mb-4 font-body leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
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
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.a
            href="/menu"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full md:w-auto bg-accent text-white py-3 px-8 rounded-full hover:bg-accent/90 transition-colors font-body text-sm font-semibold"
          >
            Lihat Menu Lengkap
          </motion.a>
        </motion.div>

      </div>
    </section>
  )
}
