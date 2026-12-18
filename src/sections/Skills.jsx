import { motion } from "framer-motion"


function Skills() {
const skillCategories = [
{
title: "Frontend",
skills: [
"HTML5",
"CSS3",
"JavaScript",
"React",
"Tailwind CSS",
"Responsive Design",
"Component-Based Development"
]
},
{
title: "Backend",
skills: [
"Node.js",
"Express.js",
"REST APIs",
"Server-Side Development",
"API Integration"
]
},
{
title: "Databases",
skills: [
"PostgreSQL",
"MongoDB",
"Database Design"
]
},
{
title: "Tools & Deployment",
skills: [
"Git",
"GitHub",
"VS Code",
"npm",
"Render"
]
}
]

    // Controls the entire grid
const containerVariants = {
  hidden: {
    opacity: 0
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25
    }
  }
}

// Controls individual skill cards
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.9
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
}

return (
<section id="skills" className="py-5 px-6 text-white pt-20 flex items-center">
<div className="max-w-5xl mx-auto px-6 w-full">

<motion.h2
  initial={{ opacity: 0, y: -30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: 0.8,
    ease: "easeOut"
  }}
  className="text-3xl md:text-4xl text-red-600 font-bold mb-10 text-center"
>
  My Skills
</motion.h2>

<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  className="grid md:grid-cols-2 gap-8"
>

{skillCategories.map((category, index) => (
<motion.div
  key={index}
  variants={cardVariants}
  whileHover={{
    scale: 1.04,
    y: -8,
    boxShadow: "0px 10px 30px rgba(59, 130, 246, 0.15)"
  }}
  transition={{ duration: 0.3 }}
  className="bg-gray-800 rounded-xl p-6 hover:shadow-lg hover:shadow-blue-500/10 transition"
>

<h3 className="text-2xl font-semibold mb-5 text-blue-400">
{category.title}
</h3>

<div className="flex flex-wrap gap-3">
{category.skills.map((skill, skillIndex) => (
<motion.span
  key={skillIndex}
  whileHover={{
    scale: 1.12,
    y: -3,
    backgroundColor: "#2563eb",
    color: "#ffffff"
  }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
  className="bg-gray-700 px-4 py-2 rounded-full text-sm font-medium cursor-default"
>
  {skill}
</motion.span>
))}
</div>

</motion.div>
))}

</motion.div>

</div>
</section>
)
}

export default Skills
