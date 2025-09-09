"use client"

import { motion } from "framer-motion"
import { Download, Eye } from "lucide-react"

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

const scrollDown = () => {
  window.scrollBy({ top: window.innerHeight, behavior: "smooth" })
}

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-background min-h-screen flex items-center">
      {/* Optimized Background Animation Elements */}
      <div className="absolute inset-0 -z-10 opacity-40">
        <motion.div
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          className="mx-auto max-w-4xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 font-poppins"
            initial={{ opacity: 0, y: 30, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <motion.span
              className="text-gradient block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                rotateY: [0, 5, 0],
              }}
              transition={{
                backgroundPosition: {
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                },
                rotateY: {
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                },
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
            >React and Nextjs Full Stack Developer Modern Web Solutions
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl leading-relaxed text-muted-foreground mb-10 max-w-3xl mx-auto font-inter"
            initial={{ opacity: 0, y: 30, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            Crafting modern web applications with cutting-edge technologies. Specializing in React, Node.js, and cloud
            solutions that bring your ideas to life.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 30, rotateX: -5 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <motion.button
              onClick={() => scrollToSection("portfolio")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-semibold transition-all duration-300 hover:bg-primary hover:text-background w-full sm:w-auto justify-center shadow-lg hover:shadow-xl hover:shadow-primary/20 font-roboto"
              whileHover={{
                scale: 1.05,
                rotateY: -5,
                rotateX: 5,
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <Eye className="w-5 h-5" />
              Explore Our Work
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Fixed Perfectly Centered Scroll Down Indicator */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center w-full pointer-events-none">
        <motion.div
          className="pointer-events-auto"
          initial={{ opacity: 0, y: 20, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          <motion.button
            onClick={scrollDown}
            className="group relative flex flex-col items-center text-muted-foreground hover:text-primary transition-colors"
            whileHover={{
              scale: 1.1,
              rotateY: 10,
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* Animated background circle */}
            <motion.div
              className="absolute inset-0 w-12 h-12 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
              }}
            />

            {/* Text */}
            <motion.span
              className="text-xs mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium font-inter"
              initial={{ y: 10 }}
              whileHover={{ y: 0 }}
            >
              Scroll Down
            </motion.span>

            {/* Enhanced scroll indicator */}
            <motion.div
              className="relative flex flex-col items-center"
              animate={{
                y: [0, 6, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              {/* Mouse icon */}
              <motion.div
                className="w-5 h-8 border-2 border-current rounded-full relative mb-1"
                whileHover={{ scale: 1.1 }}
              >
                <motion.div
                  className="w-0.5 h-1.5 bg-current rounded-full absolute top-1.5 left-1/2 transform -translate-x-1/2"
                  animate={{
                    y: [0, 3, 0],
                    opacity: [1, 0.3, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>

              {/* Arrow indicators */}
              <motion.div className="flex flex-col items-center space-y-0.5">
                {[0, 1, 2].map((index) => (
                  <motion.div
                    key={index}
                    className="w-0 h-0 border-l-[3px] border-r-[3px] border-t-[3px] border-transparent border-t-current"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      y: [0, 2, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: index * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-primary/40 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                delay: 0.5,
              }}
            />
            <motion.div
              className="absolute -bottom-1 -right-1 w-1 h-1 bg-pink-500/40 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                delay: 1,
              }}
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Simplified Floating Elements */}
      <motion.div
        className="absolute top-20 right-20 w-6 h-6 bg-primary/30 transform rotate-45"
        animate={{
          y: [0, -15, 0],
          rotate: [45, 225, 45],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-32 left-20 w-4 h-4 bg-pink-500/40 rounded-full"
        animate={{
          y: [0, 25, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
