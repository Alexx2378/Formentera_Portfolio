import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

export default function Home() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
      className="py-24 md:py-32"
    >
      <p className="text-primary text-sm tracking-widest">
        DESIGNER & DEVELOPER
      </p>

      <h1 className="mt-6 font-heading text-5xl md:text-7xl font-semibold tracking-tight">
        Hi, I'm Alexandra.
      </h1>

      <h2 className="mt-3 font-heading text-3xl md:text-5xl text-primary">
        Design with purpose.
      </h2>

      <p className="mt-6 max-w-xl text-muted leading-relaxed">
        Creating meaningful digital experiences through
        design, technology, and creativity.
      </p>

      <Link
        to="/works"
        className="mt-8 inline-flex items-center gap-3
                   rounded-xl bg-primary px-6 py-3
                   text-on-primary font-medium
                   hover:bg-primary-hover
                   transition-colors duration-300"
      >
        Explore my work
        <ArrowUpRight size={18} />
      </Link>
    </motion.section>
  )
}