'use client'

import { motion } from 'framer-motion'
import { Target, TrendingDown, Users, Globe } from 'lucide-react'

export default function About() {
  const strengths = [
    {
      icon: Target,
      title: 'Revenue-Focused',
      desc: 'Marketing tied to pipeline, not vanity metrics'
    },
    {
      icon: TrendingDown,
      title: 'CAC Optimizer',
      desc: 'Reduced acquisition costs by up to 35%'
    },
    {
      icon: Users,
      title: 'Team Builder',
      desc: 'Built and led 15+ person marketing teams'
    },
    {
      icon: Globe,
      title: 'Multi-Market',
      desc: 'Simultaneous expansion across 3 regions'
    }
  ]

  return (
    <section id="about" className="py-24 bg-[#0A0F0C]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-emerald-400 font-medium mb-4">About Me</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              The Operator Behind the Strategy
            </h2>
            <div className="space-y-4 text-emerald-50/70 leading-relaxed">
              <p>
                I&apos;m not the CMO who just sets strategy and disappears. I&apos;m the one who 
                rolls up sleeves, digs into the data, and makes sure marketing actually 
                drives revenue—not just leads.
              </p>
              <p>
                With 9+ years in B2B SaaS, I&apos;ve scaled marketing teams from 2 to 15+, 
                launched in 3 markets simultaneously, and consistently reduced CAC while 
                accelerating growth.
              </p>
              <p>
                My approach? Pipeline velocity over vanity metrics. Payback period over 
                impressions. Revenue attribution over &quot;brand awareness.&quot;
              </p>
            </div>

            {/* Tech Stack */}
            <div className="mt-8">
              <p className="text-sm text-emerald-50/50 mb-3">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {['HubSpot', 'Salesforce', 'Marketo', 'Mixpanel', 'Amplitude', 'Looker', 'Tableau', 'Mutiny'].map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 text-sm bg-emerald-900/30 border border-emerald-500/20 rounded-full text-emerald-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Strengths Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {strengths.map((strength, index) => (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 bg-emerald-950/30 border border-emerald-900/30 rounded-2xl hover:border-emerald-500/30 transition-all duration-300 group"
              >
                <strength.icon className="w-8 h-8 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-semibold mb-2">{strength.title}</h3>
                <p className="text-emerald-50/60 text-sm">{strength.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
