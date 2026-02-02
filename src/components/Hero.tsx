'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center noise-texture px-6 py-10 md:px-8 md:py-16">
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 font-heading tracking-tight">
            Tempat Ternyaman<br />
            <span className="text-accent">untuk Bercerita.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-lg md:text-xl text-foreground-muted mb-12 max-w-3xl mx-auto font-body leading-relaxed">
            Nikmati kopi rumahan dan suasana hangat di tengah dinginnya Malang. Ruang santai untuk kamu dan teman-teman.
          </p>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="/menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto bg-accent text-white py-3 px-8 rounded-full hover:bg-accent/90 transition-colors font-body text-sm font-semibold flex items-center justify-center gap-2"
          >
            Lihat Menu
            <ArrowRight size={16} />
          </motion.a>

          <motion.a
            href="https://wa.me/6289509264356"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto bg-accent text-white py-3 px-8 rounded-full hover:bg-accent/90 transition-colors font-body text-sm font-semibold flex items-center justify-center gap-2"
          >
            Reservasi Tempat
            <ArrowRight size={16} />
          </motion.a>
        </motion.div>
      </div>

      {/* Abstract gradient mesh background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}
