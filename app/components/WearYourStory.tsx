"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Code, Database, Globe, Smartphone } from "lucide-react"
import Image from "next/image"
import profile from "../../public/qirrat.jpeg"
const features = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Web Development",
    description: "Modern, responsive websites built with the latest technologies",
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Mobile Apps",
    description: "Cross-platform mobile applications using React Native",
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Backend Solutions",
    description: "Scalable server-side applications and API development",
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Full Stack",
    description: "End-to-end development from concept to deployment",
  },
]

export default function WearYourStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [50, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section id="about" ref={containerRef} className="bg-background py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Us Section */}
        <motion.div style={{ opacity }} className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16 lg:mb-24">
          <motion.div
            className="order-2 lg:order-1 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h3
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.h3>

            {/* Profile Picture integrated in text section */}
            <motion.div
              className="flex flex-col sm:flex-row items-center sm:items-start gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Profile Picture */}
              <motion.div
                className="relative w-32 h-32 sm:w-40 sm:h-40 flex-shrink-0"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-pink-500/40 rounded-full blur-xl opacity-60" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20 bg-gradient-to-br from-primary/10 to-pink-500/10">
                  <Image
                    src={profile}
                    alt="Full Stack Developer Profile"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Floating elements around profile */}
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-primary/50 rounded-full"
                  animate={{
                    y: [0, -8, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute -bottom-1 -left-1 w-3 h-3 bg-pink-500/50 rounded-full"
                  animate={{
                    y: [0, 8, 0],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </motion.div>

              {/* Text Content */}
              <motion.div
                className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-pink-500/5 to-primary/5 backdrop-blur-sm border border-primary/20 shadow-lg shadow-primary/10 flex-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-50" />
                <div className="relative space-y-4 text-base sm:text-lg text-muted-foreground">
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                  >
                   Hello, I’m Qirrat, a passionate Full Stack Developer specializing in Node.js, Django, Express.js, JavaScript, and MongoDB. 
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: true }}
                  >
                    I believe in writing clean, maintainable code and staying up-to-date with the latest industry
                    trends. From responsive web applications to mobile apps and server-side solutions, I bring ideas to
                    life through technology.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    viewport={{ once: true }}
                  >
                  Over the years, I’ve helped businesses increase engagement, streamline operations, and boost conversions by turning ideas into efficient, modern digital products tailored to their unique goals.
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            style={{ y }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="group p-4 sm:p-6 bg-gradient-to-br from-primary/10 to-pink-500/5 rounded-xl border border-primary/20 hover-lift shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 relative overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                  }}
                >
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="text-primary mb-3 transform group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{feature.description}</p>
                  </div>

                  {/* Decorative elements */}
                  <motion.div
                    className="absolute top-2 right-2 w-2 h-2 bg-primary/30 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: index * 0.5,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
