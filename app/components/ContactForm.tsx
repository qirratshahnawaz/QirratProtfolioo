"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  {
    name: "LinkedIn",
    icon: <Linkedin className="w-8 h-8" />,
    href: "https://www.linkedin.com/in/qirrat-shahnawaz/",
    color: "hover:text-blue-600",
    bgColor: "hover:bg-blue-50",
  },
  
  {
    name: "Upwork",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3.002-2.439-5.453-5.439-5.453z" />
      </svg>
    ),
    href: "https://www.upwork.com/freelancers/~012b9cd97fe4b2a6cf?mp_source=share",
    color: "hover:text-green-600",
    bgColor: "hover:bg-green-50",
  },
  {
    name: "Fiverr",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.004 15.588a.995.995 0 0 1-.995.995H18.01a.995.995 0 0 1-.995-.995v-4.99a.995.995 0 0 1 .995-.995h3.999a.995.995 0 0 1 .995.995v4.99zm-7.99 0a.995.995 0 0 1-.995.995H10.02a.995.995 0 0 1-.995-.995v-4.99a.995.995 0 0 1 .995-.995h3.999a.995.995 0 0 1 .995.995v4.99zm-7.99 0a.995.995 0 0 1-.995.995H2.03a.995.995 0 0 1-.995-.995v-4.99a.995.995 0 0 1 .995-.995h3.999a.995.995 0 0 1 .995.995v4.99z" />
      </svg>
    ),
    href: "https://www.fiverr.com/s/e6AelpD",
    color: "hover:text-green-500",
    bgColor: "hover:bg-green-50",
  },
  {
    name: "Email",
    icon: <Mail className="w-8 h-8" />,
    href: "mailto:qirrat82@gmail.com",
    color: "hover:text-red-600",
    bgColor: "hover:bg-red-50",
  },
]

export default function ContactForm() {
  return (
    <section id="contact" className="bg-background py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">Get in Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let's connect and discuss how we can work together on your next project. Feel free to reach out through any
            of these platforms.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col items-center p-8 bg-gradient-to-br from-primary/10 via-pink-500/5 to-primary/5 rounded-3xl border border-primary/20 transition-all duration-500 ${link.bgColor} ${link.color} hover-lift overflow-hidden min-w-[140px]`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                rotateX: 5,
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              {/* Animated background gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/50 to-pink-500/50 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  className="mb-4 text-muted-foreground group-hover:text-current transition-colors duration-300 relative"
                  whileHover={{
                    rotateY: 360,
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  {link.icon}

                  {/* Icon glow effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                    style={{
                      filter: "blur(8px)",
                      background: "currentColor",
                      borderRadius: "50%",
                    }}
                  />
                </motion.div>

                <motion.span
                  className="text-sm font-semibold text-foreground group-hover:text-current transition-colors duration-300"
                  style={{
                    transform: "translateZ(10px)",
                  }}
                >
                  {link.name}
                </motion.span>
              </div>

              {/* Floating particles */}
              <motion.div
                className="absolute top-4 right-4 w-2 h-2 bg-primary/40 rounded-full"
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: index * 0.5,
                }}
              />

              <motion.div
                className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-pink-500/40 rounded-full"
                animate={{
                  y: [0, 10, 0],
                  opacity: [0.3, 0.7, 0.3],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: index * 0.5 + 1,
                }}
              />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">Available for freelance opportunities and full-time positions</p>
        </motion.div>
      </div>
    </section>
  )
}
