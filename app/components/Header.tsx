"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"
import { Palette, Menu, X } from "lucide-react"

const colorThemes = [
  {
    name: "Deep Magenta",
    primary: "hsl(332 84% 34%)",
    secondary: "hsl(0 0% 14.9%)",
    accent: "hsl(332 84% 34%)",
  },
  {
    name: "Purple",
    primary: "hsl(262.1 83.3% 57.8%)",
    secondary: "hsl(0 0% 14.9%)",
    accent: "hsl(270 91.2% 65.8%)",
  },
  {
    name: "Cyan",
    primary: "hsl(180 100% 50%)",
    secondary: "hsl(0 0% 14.9%)",
    accent: "hsl(180 91.2% 60.8%)",
  },
  {
    name: "Orange",
    primary: "hsl(24.6 95% 53.1%)",
    secondary: "hsl(0 0% 14.9%)",
    accent: "hsl(24 91.2% 60.8%)",
  },
  {
    name: "Green",
    primary: "hsl(142.1 76.2% 36.3%)",
    secondary: "hsl(0 0% 14.9%)",
    accent: "hsl(142 91.2% 45.8%)",
  },
  {
    name: "Red",
    primary: "hsl(0 84.2% 60.2%)",
    secondary: "hsl(0 0% 14.9%)",
    accent: "hsl(0 91.2% 65.8%)",
  },
]

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

export default function Header() {
  const [mounted, setMounted] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false)
  const [currentThemeIndex, setCurrentThemeIndex] = useState(0)
  const { theme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  const menuItems = [
    { name: "Work", href: "portfolio" },
    { name: "About", href: "about" },
    { name: "Skills", href: "skills" },
    { name: "Contact", href: "contact" },
  ]

  const changeColorTheme = (themeIndex: number) => {
    const selectedTheme = colorThemes[themeIndex]
    const root = document.documentElement

    root.style.setProperty(
      "--primary",
      selectedTheme.primary.match(/\d+\.?\d*\s+\d+\.?\d*%\s+\d+\.?\d*%/)?.[0] || "330.4 81.2% 60.4%",
    )
    root.style.setProperty(
      "--secondary",
      selectedTheme.secondary.match(/\d+\.?\d*\s+\d+\.?\d*%\s+\d+\.?\d*%/)?.[0] || "0 0% 14.9%",
    )
    root.style.setProperty(
      "--accent",
      selectedTheme.accent.match(/\d+\.?\d*\s+\d+\.?\d*%\s+\d+\.?\d*%/)?.[0] || "330.4 81.2% 60.4%",
    )

    setCurrentThemeIndex(themeIndex)
    setIsThemeMenuOpen(false)
  }

  const handleMenuClick = (href: string) => {
    scrollToSection(href)
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-primary/20"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        <motion.div className="flex lg:flex-1" whileHover={{ scale: 1.05 }}>
          <button onClick={() => scrollToSection("hero")} className="-m-1.5 p-1.5">
            <span className="text-xl font-bold text-gradient">Full Stack Developer</span>
          </button>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-x-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <button
                onClick={() => scrollToSection(item.href)}
                className="text-base font-semibold leading-6 text-foreground hover:text-primary transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </button>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-6">
          {/* Color Theme Toggle */}
          {mounted && (
            <div className="relative">
              <motion.button
                onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
                className="rounded-full p-2 bg-primary/20 text-primary hover:bg-primary/30 transition-colors border border-primary/30"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Palette className="h-5 w-5" />
              </motion.button>

              <AnimatePresence>
                {isThemeMenuOpen && (
                  <motion.div
                    className="absolute right-0 top-12 bg-background/95 backdrop-blur-md border border-primary/30 rounded-lg p-3 shadow-lg shadow-primary/20 min-w-[180px]"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    {colorThemes.map((colorTheme, index) => (
                      <motion.button
                        key={colorTheme.name}
                        onClick={() => changeColorTheme(index)}
                        className={`w-full text-left px-3 py-3 ${index !== colorThemes.length - 1 ? "mb-2" : ""} rounded-md text-sm transition-colors flex items-center gap-2 ${
                          currentThemeIndex === index
                            ? "bg-primary/20 text-primary"
                            : "hover:bg-primary/10 text-foreground"
                        }`}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div
                          className="w-3 h-3 rounded-full border border-primary/50"
                          style={{ backgroundColor: colorTheme.primary }}
                        />
                        {colorTheme.name}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden rounded-full p-2 bg-primary/20 text-primary hover:bg-primary/30 transition-colors border border-primary/30"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden bg-background/95 backdrop-blur-md border-t border-primary/20"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-4">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <button
                    onClick={() => handleMenuClick(item.href)}
                    className="block text-lg font-semibold text-foreground hover:text-primary transition-colors py-2 w-full text-left"
                  >
                    {item.name}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
