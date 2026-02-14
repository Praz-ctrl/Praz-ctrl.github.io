'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Database, Server, Terminal } from 'lucide-react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const focusAreas = [
    { icon: Code2, title: 'Programming', description: 'Full-stack development with modern frameworks' },
    { icon: Terminal, title: 'Linux', description: 'System administration and automation' },
    { icon: Database, title: 'Database', description: 'SQL, NoSQL, and data modeling' },
    { icon: Server, title: 'Systems', description: 'DevOps, CI/CD, and infrastructure' },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">About Me</span>
            </h2>
            <div className="w-20 h-1 bg-accent-cyan mx-auto rounded-full" />
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold text-white">
                Passionate about{' '}
                <span className="text-accent-cyan">Data Science</span> &{' '}
                <span className="text-accent-blue">Development</span>
              </h3>
              
              <p className="text-gray-400 text-lg leading-relaxed">
                I'm an aspiring Data Scientist and Full-Stack Developer from Nepal, currently based in India. 
                My journey in tech is driven by curiosity and a passion for building scalable, efficient solutions.
              </p>

              <p className="text-gray-400 text-lg leading-relaxed">
                As a Vibecoder enthusiast, I believe in writing clean, maintainable code while 
                embracing modern development practices. My focus spans across programming languages, 
                Linux systems, database architecture, and DevOps methodologies.
              </p>

              <p className="text-gray-400 text-lg leading-relaxed">
                I'm constantly learning and exploring new technologies, with a goal of creating 
                impactful solutions that bridge data science and software engineering.
              </p>
            </motion.div>

            {/* Focus Areas Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              {focusAreas.map((area, index) => (
                <motion.div
                  key={area.title}
                  variants={itemVariants}
                  className="glass-hover p-6 rounded-xl"
                  whileHover={{ scale: 1.05 }}
                >
                  <area.icon className="text-accent-cyan mb-4" size={32} />
                  <h4 className="text-lg font-bold mb-2">{area.title}</h4>
                  <p className="text-gray-400 text-sm">{area.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}