

import { motion, useMotionValue, useSpring } from "framer-motion"

function About() {

const x = useMotionValue(0)
const y = useMotionValue(0)

const springX = useSpring(x, {
  stiffness: 150,
  damping: 15
})

const springY = useSpring(y, {
  stiffness: 150,
  damping: 15
})

const handleMouseMove = (event) => {
  const rect = event.currentTarget.getBoundingClientRect()

  const moveX = event.clientX - rect.left - rect.width / 2
  const moveY = event.clientY - rect.top - rect.height / 2

  x.set(moveX * 0.2)
  y.set(moveY * 0.2)
}

const handleMouseLeave = () => {
  x.set(0)
  y.set(0)
    }
    
    // Animation for the entire text container
const textContainerVariants = {
  hidden: {
    opacity: 0
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
}

// Animation for each individual element
const textItemVariants = {
  hidden: {
    opacity: 0,
    y: 30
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

    const getAssetUrl = (path) => {

    const base = import.meta.env.BASE_URL.endsWith("/")
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`

        return `${base}${path.replace(/^\/+/, "")}`
        
    }
    

  return (
    <section
      id="about"
      className="py-24 px-6 flex items-center justify-center text-white"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4">

        {/* ABOUT TEXT */}

        <motion.div
  variants={textContainerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  whileHover={{
    scale: 1.03,
    transition: { duration: 0.3 }
  }}
>

          <motion.h2
  variants={textItemVariants}
  className="text-2xl md:text-3xl font-bold text-red-600 font-calligraphy mb-6"
>
  About Me
</motion.h2>

         <motion.p
  variants={textItemVariants}
  className="text-lg md:text-xl text-gray-300 mb-4 leading-relaxed"
>
  Hi, I’m Job — I am a software development student with passion for both the frontend and the backend!
</motion.p>

          <motion.p
  variants={textItemVariants}
  className="text-gray-400 mb-6 leading-relaxed"
>
  I enjoy creating responsive user-friendly designs and continuously improving my skills through real world projects.
</motion.p>

          
                  <motion.a
                    variants={textItemVariants}
                      style={{
  x: springX,
  y: springY
}}
onMouseMove={handleMouseMove}
onMouseLeave={handleMouseLeave}
  href={`${import.meta.env.BASE_URL}Full-stack-dev_resume.docx.docx`}
  download
  whileHover={{
    scale: 1.07,
    y: -5,
    boxShadow: "0px 8px 25px rgba(59, 130, 246, 0.5)"
  }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.25 }}
  className="inline-block bg-blue-500 px-6 font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors"
>
  <motion.span
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0.9 }}
  >
    Steal a copy of my CV 😎 ↓
  </motion.span>
</motion.a>


        </motion.div>

        {/* PROFILE PICTURE SECTION */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex justify-center"
        >

          {/* HOVER WRAPPER */}

          <motion.div
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative flex flex-col items-center group"
          >

                      {/* FLOATING WRAPPER */}
                      

{/* FLOATING PROGRAMMING SYMBOLS */}

<motion.div
  animate={{ y: [0, -15, 0], rotate: [0, 12, 0] }}
  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
  className="absolute -top-5 -left-8 text-blue-400 text-4xl font-bold pointer-events-none z-20"
>
  {"{}"}
</motion.div>

<motion.div
  animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
  className="absolute top-8 -right-8 text-purple-400 text-3xl font-bold pointer-events-none z-20"
>
  JS
</motion.div>

<motion.div
  animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
  className="absolute -bottom-4 -right-5 text-cyan-400 text-3xl font-bold pointer-events-none z-20"
>
  {"</>"}
</motion.div>


            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-64 h-64 md:w-72 md:h-72"
            >

              {/* BACKGROUND GLOW */}

              <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-2xl" />

              {/* ROTATING GRADIENT RING */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(#00e5ff, #3b82f6, #a855f7, #ec4899, #00e5ff)"
                }}
              />

              {/* PROFILE PHOTOGRAPH */}

              <div className="absolute inset-2 rounded-full overflow-hidden z-10 bg-gray-900">
                <img
                  src={getAssetUrl("profile.png")}
                  alt="Job Oboth"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

            </motion.div>

            {/* CHEEKY HOVER MESSAGE */}

            <p
              className="mt-5 text-sm text-blue-300 font-medium
                         opacity-0 group-hover:opacity-100
                         transition-opacity duration-300"
            >
              Yep, that's me. The developer behind the pixels! 😎
            </p>

          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}

export default About
