'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-surface-border warm-shadow"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-shrink-0"
        >
          <h1 className="text-xl md:text-2xl font-bold text-accent tracking-tighter font-heading">
            Latar Temu
          </h1>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-1 items-center justify-end space-x-4 md:space-x-8">
          <a href="#home" className="text-foreground hover:text-accent transition-colors font-body text-sm px-2 py-1">
            Home
          </a>
          <a href="/menu" className="text-foreground hover:text-accent transition-colors font-body text-sm px-2 py-1">
            Menu
          </a>
          <a href="#lokasi" className="text-foreground hover:text-accent transition-colors font-body text-sm px-2 py-1">
            Lokasi
          </a>
          <motion.a
            href="https://wa.me/6289509264356"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent text-white px-4 py-2 rounded-full font-body text-sm font-semibold hover:bg-accent/90 transition-colors"
          >
            Order WA
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground hover:text-accent p-2"
            aria-label="Toggle menu"
            title="Toggle menu"
          >
            <div className="w-6 h-0.5 bg-current mb-1.5"></div>
            <div className="w-6 h-0.5 bg-current mb-1.5"></div>
            <div className="w-6 h-0.5 bg-current"></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-surface border border-surface-border rounded-xl mt-2">
            <a href="#home" className="block text-foreground hover:text-accent px-3 py-2 font-body text-sm">
              Home
            </a>
            <a href="/menu" className="block text-foreground hover:text-accent px-3 py-2 font-body text-sm">
              Menu
            </a>
            <a href="#lokasi" className="block text-foreground hover:text-accent px-3 py-2 font-body text-sm">
              Lokasi
            </a>
            <a
              href="https://wa.me/6289509264356"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-accent text-white py-3 px-6 rounded-full font-body text-sm font-semibold hover:bg-accent/90 transition-colors text-center"
            >
              Order WA
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
