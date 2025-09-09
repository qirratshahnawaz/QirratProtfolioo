"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function Footer() {
  return (
    <motion.footer
      className="bg-background border-t border-border"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <motion.nav
          className="grid grid-cols-2 sm:flex sm:justify-center sm:space-x-12 gap-4 sm:gap-0 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          aria-label="Footer"
        >
          {["About", "Work", "Services", "Contact", "Privacy", "Terms"].map((item, index) => (
            <motion.div
              key={item}
              className="text-center sm:text-left"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href="#"
                className="text-sm leading-6 text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </motion.nav>
        <motion.p
          className="text-center text-sm leading-5 text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          Designed & Developed by Qirrat Full Stack Developer. Copyright © 2024
        </motion.p>
      </div>
    </motion.footer>
  )
}
