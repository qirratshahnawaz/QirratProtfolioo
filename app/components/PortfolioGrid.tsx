"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "MovieHub E-commerce",
    description: "Online platform for movie merchandise",
    imageUrl: "./movie.png",
    category: "Web Design",
    tech: ["React", "Node.js", "MongoDB"],
    projectUrl: "https://movie-hubweb.vercel.app/",
  },
  {
    id: 2,
    title: "Conqr Animation Website",
    description: "Creative agency site with stunning animations",
    imageUrl: "./conqr.png",
    category: "Web Design",
    tech: ["Next.js", "Tailwind", "Framer Motion", "tailwindcss"],
    projectUrl: "https://www.conqr.mx/",
  },
  {
    id: 3,
    title: "VRYL Animation website",
    description: "Vyrl is a digital agency creating bold, immersive online experiences.",
    imageUrl: "./vyrl.png",
    category: "Web Design",
    tech: ["Nextjs", "Framer Motion", "Threejs"],
    projectUrl: "https://vyrl.ae/",
  },
  {
    id: 4,
    title: "Coffee Mobile App",
    description: "Order coffee and find nearby cafes",
    imageUrl: "./coffee.png",
    category: "Mobile App",
    tech: ["React Native", "Expo go", "Restful API"],
    projectUrl: "https://sweet-granita-2322f7.netlify.app/",
  },
  {
    id: 5,
    title: "Elmwood Models",
    description:
      "We can help you find the best car. Check our reviews, compare models and find cars for sale.",
    imageUrl: "./elmwood.png",
    category: "Web Design",
    tech: ["Nextjs", "Socket.io", "Mongodb", "Nodejs", "Restful API"],
    projectUrl: "https://elmwood.cloudbourne.co.uk/",
  },
  {
    id: 6,
    title: "E-commerce Online Shop",
    description: "Modern e-commerce platform for fashion products",
    imageUrl: "./ecommerce.png",
    category: "Mobile App",
    tech: ["React Native", "Expo go", "Node.js", "Blockchain", "tailwindcss"],
    projectUrl: "https://fancy-heliotrope-2c9d04.netlify.app/",
  },
  {
    id: 7,
    title: "Logo Design consultancy",
    description:
      "Cloudbourne Design Services understand the importance of conveying your original ideas into a professional emblem for your brand or business.",
    imageUrl: "./design.png",
    category: "Web Design",
    tech: ["Reactjs", "Nodejs", "Express", "MongoDB", "Typescript", "Tailwindcss"],
    projectUrl: "https://designs.cloudbourne.co.uk/",
  },
  {
    id: 8,
    title: "Cargo Website",
    description: "Beautiful weather forecasting mobile application",
    imageUrl: "./cargo.png",
    category: "Web design",
    tech: ["React", "API Integration", "Maps", "TypeScript", "Tailwindcss"],
    projectUrl: "https://k7express.com/",
  },
]

const categories = ["All", "Web Design", "Mobile App"]

export default function PortfolioGrid() {
  const [filter, setFilter] = useState("All")
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const filteredProjects =
    filter === "All" ? projects : projects.filter((project) => project.category === filter)

  return (
    <section
      id="portfolio"
      className="py-12 sm:py-16 lg:py-20 bg-background relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Our Work
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A showcase of our latest projects and creative solutions.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-primary text-background shadow-lg shadow-primary/30 scale-105"
                  : "bg-background/50 text-foreground border border-primary/30 hover:bg-primary/10 hover:border-primary/50"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 100 }}
                className="group relative bg-background/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl overflow-hidden border border-primary/20 shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Image */}
                <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                  <motion.div className="absolute inset-0" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <div className="absolute bottom-4 left-4 right-4">
                      <motion.div
                        className="flex flex-wrap gap-1 sm:gap-2"
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        {project.tech.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full backdrop-blur-sm"
                            initial={{ scale: 0 }}
                            whileHover={{ scale: 1 }}
                            transition={{ delay: 0.2 + techIndex * 0.05 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Category Icon */}
                  <motion.div
                    className="absolute top-4 right-4 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    <span className="text-primary text-sm">
                      {project.category === "Web Design" ? "🌐" : "📱"}
                    </span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-2">
                    <motion.span
                      className="text-xs sm:text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-full"
                      whileHover={{ scale: 1.05 }}
                    >
                      {project.category}
                    </motion.span>
                  </div>

                  <motion.h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </motion.h3>

                  <motion.p className="text-sm sm:text-base text-muted-foreground mb-4">
                    {project.description}
                  </motion.p>

                  <motion.a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary hover:text-primary/80 transition-colors text-sm sm:text-base font-medium group"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Project
                    <motion.svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ rotate: hoveredProject === project.id ? [0, 360] : 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </motion.svg>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* More Projects Button */}
        <div className="text-center mt-12">
          <motion.a
            href="https://www.fiverr.com/s/e6AelpD" // 👉 Replace with your Fiverr profile link
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-primary text-background font-medium rounded-full shadow-lg hover:bg-primary/90 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            More Projects →
          </motion.a>
        </div>
      </div>
    </section>
  )
}
