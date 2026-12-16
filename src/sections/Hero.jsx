import { motion } from "framer-motion"
import { useState, useEffect } from "react"

// Animation configuration for the container
const containerVariants = {
  hidden: {
    opacity: 0
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

// Animation configuration for individual elements
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
}


function TypewriterText() {

  const titles = [
    "Full-Stack JavaScript Developer",
    "API Builder",
    "Problem Solver",
    "Software Developer"
  ]

  const [text, setText] = useState("")
  const [titleIndex, setTitleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {

    const currentTitle = titles[titleIndex]

    let speed = isDeleting ? 45 : 90

    // Pause when a complete title has been typed
    if (!isDeleting && text === currentTitle) {
      speed = 1300
    }

    // Move to the next title when deletion finishes
    if (isDeleting && text === "") {
      setIsDeleting(false)

      setTitleIndex((prev) =>
        (prev + 1) % titles.length
      )

      return
    }

    const timer = setTimeout(() => {

      if (!isDeleting) {

        if (text === currentTitle) {
          setIsDeleting(true)
        } else {
          setText(
            currentTitle.slice(0, text.length + 1)
          )
        }

      } else {

        setText(
          currentTitle.slice(0, text.length - 1)
        )

      }

    }, speed)

    return () => clearTimeout(timer)

  }, [text, isDeleting, titleIndex])

  return (
    <span className="text-blue-400">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  )
}


function Hero({ title, subtitle, subtitle2 }) {
  const [showJoke, setShowJoke] = useState(false)
  return (
    <section
      id="home"
      className="relative overflow-hidden py-24 px-6 flex flex-col items-center justify-center text-white bg-gradient-to-b from-gray-900 to-black"
    >


{/* Floating programming elements */}

<motion.div
  aria-hidden="true"
  animate={{
    y: [0, -20, 0],
    rotate: [0, 12, 0]
  }}
  transition={{
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut"
  }}
  className="absolute top-16 left-[10%] text-blue-400/40 text-5xl font-bold pointer-events-none select-none"
>
  {"{}"}
</motion.div>

<motion.div
  aria-hidden="true"
  animate={{
    y: [0, 25, 0],
    rotate: [0, -15, 0],
    scale: [1, 1.1, 1]
  }}
  transition={{
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  }}
  className="absolute top-32 right-[12%] text-purple-400/50 text-4xl font-bold pointer-events-none select-none"
>
  JS
</motion.div>

<motion.div
  aria-hidden="true"
  animate={{
    y: [0, -15, 0],
    x: [0, 10, 0]
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut"
  }}
  className="absolute bottom-12 right-[20%] text-cyan-400/40 text-4xl font-bold pointer-events-none select-none"
>
  {"</>"}
</motion.div>


      {/* Animated background decoration */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          x: [0, 15, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* Hero content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >

        <motion.h1
          variants={itemVariants}
          className="text-3xl md:text-5xl font-bold mb-5"
        >
          {title}
        </motion.h1>

        
<motion.div
  variants={itemVariants}
  className="relative mb-5 min-h-12 flex flex-col items-center"
  onHoverStart={() => setShowJoke(true)}
  onHoverEnd={() => setShowJoke(false)}
>
  <p className="text-lg md:text-2xl font-semibold cursor-pointer">
    <TypewriterText />
  </p>

  <motion.div
    initial={{ opacity: 0, y: 8, scale: 0.95 }}
    animate={{
      opacity: showJoke ? 1 : 0,
      y: showJoke ? 0 : 8,
      scale: showJoke ? 1 : 0.95
    }}
    transition={{ duration: 0.25 }}
    className="absolute top-full mt-2 bg-gray-800 border border-blue-400/30 rounded-lg px-4 py-2 text-sm text-blue-300 shadow-lg pointer-events-none"
  >
    I turn coffee into code... and bugs into unexpected features! ☕😂
  </motion.div>
</motion.div>


        <motion.p
          variants={itemVariants}
          className="text-lg md:text-2xl leading-relaxed text-gray-300 mb-8"
        >
          {subtitle2}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center"
        >

          <motion.button
            whileHover={{
              scale: 1.08,
              y: -5
            }}
            whileTap={{
              scale: 0.95
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 15
            }}
            onClick={() => {
              document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth"
              })
            }}
            className="bg-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            View Projects
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.08,
              y: -5
            }}
            whileTap={{
              scale: 0.95
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 15
            }}
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth"
              })
            }}
            className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors"
          >
            Contact Me
          </motion.button>

        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero