'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl w-full text-center"
      >
        {/* Greeting */}
        <motion.div
          variants={itemVariants}
          className="inline-block glass px-6 py-2 rounded-full mb-6"
        >
          <span className="text-accent-cyan font-mono text-sm">
            👋 Hello, I'm based in India
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6"
        >
          <span className="gradient-text glow-text">Prajwal Agrawal</span>
        </motion.h1>

        {/* Roles */}
        <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-8 font-mono"
        >
          <span className="text-accent-cyan">Aspiring Data Scientist</span>
          <span className="mx-2">|</span>
          <span className="text-accent-blue">Vibecoder</span>
          <span className="mx-2">|</span>
          <span className="text-accent-purple">Full-Stack Dev</span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-12"
        >
          From Nepal, focused on Programming, Linux, Database & Systems.
          Building innovative solutions with DevOps practices and modern tech stacks.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <a
            href="#projects"
            className="glass-hover px-8 py-4 rounded-lg font-semibold bg-accent-cyan text-dark-bg hover:glow transition-all"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="glass-hover px-8 py-4 rounded-lg font-semibold border border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10 transition-all"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex gap-6 justify-center"
        >
          {[
            { icon: Github, href: 'https://github.com/Praz-ctrl', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/prajwal-agrawal-5b7009385/', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:prajwalagrawal1348@gmail.com', label: 'Email' },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-hover p-4 rounded-full hover:text-accent-cyan transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={social.label}
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="text-accent-cyan" size={32} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}