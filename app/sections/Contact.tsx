'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, Calendar, ArrowRight } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-emerald-950/20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-emerald-400 font-medium mb-4">Get in Touch</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let&apos;s Build Something Great
          </h2>
          <p className="text-emerald-50/60 max-w-2xl mx-auto">
            Looking for a fractional CMO to accelerate your B2B SaaS growth? 
            Let&apos;s discuss how I can help.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          <motion.a
            href="mailto:julia@example.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group p-6 bg-[#0A0F0C] border border-emerald-900/30 rounded-2xl hover:border-emerald-500/40 transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-900/40 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-white font-semibold mb-1">Email</h3>
            <p className="text-emerald-50/50 text-sm mb-3">julia@example.com</p>
            <span className="inline-flex items-center gap-1 text-emerald-400 text-sm">
              Send Message <ArrowRight className="w-4 h-4" />
            </span>
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/juliasanchez"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group p-6 bg-[#0A0F0C] border border-emerald-900/30 rounded-2xl hover:border-emerald-500/40 transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-900/40 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Linkedin className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-white font-semibold mb-1">LinkedIn</h3>
            <p className="text-emerald-50/50 text-sm mb-3">Connect with me</p>
            <span className="inline-flex items-center gap-1 text-emerald-400 text-sm">
              View Profile <ArrowRight className="w-4 h-4" />
            </span>
          </motion.a>

          <motion.a
            href="https://calendly.com/juliasanchez"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group p-6 bg-emerald-600 border border-emerald-500 rounded-2xl hover:bg-emerald-500 transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white font-semibold mb-1">Schedule a Call</h3>
            <p className="text-emerald-100 text-sm mb-3">30-min discovery</p>
            <span className="inline-flex items-center gap-1 text-white text-sm font-medium">
              Book Now <ArrowRight className="w-4 h-4" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
