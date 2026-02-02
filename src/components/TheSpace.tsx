'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function TheSpace() {
  return (
    <section className="py-20 bg-background px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-heading tracking-tight">
              Tentang <span className="text-accent">Latar Temu</span>
            </h2>

            <div className="space-y-4">
              <p className="text-foreground font-body text-lg leading-relaxed">
                Tempat nyaman untuk ngobrol, belajar, atau sekadar melepas penat. 
                Didesain dengan sentuhan hangat untuk kenyamanan maksimal.
              </p>

              <p className="text-foreground-muted font-body leading-relaxed">
                Setiap sudut dirancang untuk membuatmu betah — dari sofa empuk hingga 
                pencahayaan yang hangat. Dengan WiFi stabil dan banyak colokan listrik, 
                kamu bisa produktif seharian tanpa khawatir.
              </p>

              <p className="text-foreground-muted font-body leading-relaxed">
                Atmosfer yang cozy dan minimalis membantu kamu fokus pada hal penting: 
                percakapan seru dan momen berharga bersama teman-teman.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8"
            >
              <motion.a
                href="https://wa.me/6289509264356"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto bg-accent text-white py-3 px-8 rounded-full hover:bg-accent/90 transition-colors font-body text-sm font-semibold"
              >
                Reservasi Workspace
              </motion.a>
            </motion.div>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square relative rounded-xl overflow-hidden warm-shadow border border-surface-border">

              <Image
                src="/cafe.png"
                alt="Interior Latar Temu"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              {/* cozy overlay */}
              <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-transparent"></div>
              <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300"></div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/5 rounded-full"></div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
