'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Github, Linkedin, MapPin } from 'lucide-react'

export default function Contact() {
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

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'prajwalagrawal1348@gmail.com',
      href: 'mailto:prajwalagrawal1348@gmail.com',
      color: 'text-accent-cyan',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@Praz-ctrl',
      href: 'https://github.com/Praz-ctrl',
      color: 'text-accent-blue',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Prajwal Agrawal',
      href: 'https://linkedin.com/in/prajwal-agrawal-5b7009385/',
      color: 'text-accent-purple',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India (From Nepal)',
      href: null,
      color: 'text-accent-cyan',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Get In Touch</span>
            </h2>
            <div className="w-20 h-1 bg-accent-cyan mx-auto rounded-full mb-6" />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities 
              to be part of your vision. Feel free to reach out!
            </p>
          </motion.div>

          {/* Contact Methods Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.label}
                variants={itemVariants}
                className="glass-hover p-6 rounded-xl text-center"
                whileHover={{ scale: 1.05 }}
              >
                <method.icon className={`${method.color} mx-auto mb-4`} size={32} />
                <h3 className="text-white font-semibold mb-2">{method.label}</h3>
                {method.href ? (
                  <a
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-gray-400 hover:text-accent-cyan transition-colors text-sm break-all"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-gray-400 text-sm">{method.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="glass-hover p-8 rounded-xl text-center"
          >
            <h3 className="text-2xl font-bold mb-4">
              Ready to start a project?
            </h3>
            <p className="text-gray-400 mb-6">
              Let's build something amazing together
            </p>
            <motion.a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-white rounded-lg font-semibold hover:glow transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={20} />
              Send me an email
            </motion.a>
          </motion.div>

          {/* Footer */}
          <motion.footer
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-dark-border text-center text-gray-500"
          >
            <p className="font-mono text-sm">
              © 2026 Prajwal Agrawal. Built with Next.js, TypeScript & Tailwind CSS
            </p>
            <p className="mt-2 text-xs">
              Designed & Developed with <span className="text-accent-cyan">❤</span> in India
            </p>
          </motion.footer>
        </motion.div>
      </div>
    </section>
  )
}