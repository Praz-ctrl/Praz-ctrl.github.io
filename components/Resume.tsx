'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Download, FileText } from 'lucide-react'

export default function Resume() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-card/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="glass-hover p-12 rounded-2xl text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-accent-cyan/10 rounded-full mb-6"
          >
            <FileText className="text-accent-cyan" size={40} />
          </motion.div>

          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Download My Resume</span>
          </h2>
          
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Interested in working together? Download my resume to learn more about 
            my experience, skills, and achievements.
          </p>

          <motion.a
            href="/resume.pdf"
            download="Prajwal_Agrawal_Resume.pdf"
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent-cyan text-dark-bg rounded-lg font-semibold hover:glow transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={20} />
            Download Resume
          </motion.a>

          <p className="text-gray-500 text-sm mt-4">
            PDF • Last updated February 2026
          </p>
        </motion.div>
      </div>
    </section>
  )
}