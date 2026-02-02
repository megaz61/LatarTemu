'use client'

import { motion } from 'framer-motion'
import { MapPin, Instagram, Coffee } from 'lucide-react'

export default function LocationFooter() {
  return (
    <section id="lokasi" className="py-20 bg-surface/50 px-6 md:px-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Location Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading tracking-tight">
            Lokasi <span className="text-accent">& Kontak</span>
          </h2>
          <p className="text-foreground-muted font-body max-w-2xl mx-auto">
            Temukan rumah kedua kami di pusat kota Malang, area kampus yang strategis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-surface border border-surface-border rounded-xl overflow-hidden warm-shadow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.2998467327587!2d112.6286!3d-7.9797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78827f9f3f9f9f%3A0x9f9f9f9f9f9f9f9f!2sJl.%20Soekarno%20Hatta%20No.%20A4%2C%20Malang%2C%20Jawa%20Timur!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Address */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4 font-heading uppercase flex items-center gap-3">
                <MapPin size={24} className="text-accent" />
                Alamat
              </h3>
              <p className="text-foreground/80 font-body leading-relaxed">
                Jl. Soekarno Hatta No. A4, Malang, Jawa Timur<br />
                (Area Kampus)
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4 font-heading uppercase flex items-center gap-3">
                <Coffee size={24} className="text-accent" />
                Kontak
              </h3>
              <div className="space-y-3">
                <motion.a
                  href="https://wa.me/6289509264356"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  className="block text-foreground-muted font-body hover:text-accent transition-colors"
                >
                  WhatsApp: 0895-0926-4356
                </motion.a>
                <motion.a
                  href="mailto:hello@latartemu.id"
                  whileHover={{ x: 5 }}
                  className="block text-foreground-muted font-body hover:text-accent transition-colors"
                >
                  Email: hello@latartemu.id
                </motion.a>
                <motion.a
                  href="https://instagram.com/latartemu"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-foreground-muted font-body hover:text-accent transition-colors"
                >
                  <Instagram size={18} />
                  @latartemu
                </motion.a>
              </div>
            </div>

            {/* Operating Hours */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4 font-heading uppercase">
                Jam Operasional
              </h3>
              <div className="space-y-2 text-foreground-muted font-body">
                <p>Senin - Jumat: 08:00 - 23:00</p>
                <p>Sabtu - Minggu: 09:00 - 00:00</p>
              </div>
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <motion.a
                href="https://wa.me/6289509264356"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto bg-accent text-white py-3 px-8 rounded-full hover:bg-accent/90 transition-colors font-body text-sm font-semibold"
              >
                Order Sekarang
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-surface-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-foreground-muted font-body text-sm">
              © 2026 Latar Temu. Dibuat dengan ❤️ di Malang.
            </p>
            <p className="text-foreground/40 font-body text-xs mt-2">
              Tempat Ternyaman untuk Bercerita.
            </p>
          </motion.div>
        </div>
      </footer>
    </section>
  )
}
