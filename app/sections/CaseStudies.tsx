'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, TrendingUp, MapPin, DollarSign } from 'lucide-react'

export default function CaseStudies() {
  const cases = [
    {
      icon: TrendingUp,
      company: 'Teamtailor',
      title: 'Iberia Expansion',
      metric: '40%',
      metricLabel: 'Pipeline Growth',
      description: 'Built the marketing foundation for ATS leader expansion into Iberian market. Established enterprise acquisition motion and partner channel.',
      tags: ['B2B SaaS', 'Market Entry', 'Enterprise']
    },
    {
      icon: MapPin,
      company: 'Tiller Systems',
      title: 'Italy Launch',
      metric: '300+',
      metricLabel: 'Points of Sale',
      description: 'Led market entry strategy for iPad POS solution. Opened 300+ locations in 18 months through field marketing and local partnerships.',
      tags: ['Market Entry', 'Field Marketing', 'Retail']
    },
    {
      icon: DollarSign,
      company: 'WeRoad',
      title: 'CAC Optimization',
      metric: '-23%',
      metricLabel: 'CAC Reduction',
      description: 'Implemented attribution modeling and creative testing framework. Reduced customer acquisition cost by 23% while scaling spend.',
      tags: ['Growth', 'Paid Social', 'Attribution']
    }
  ]

  return (
    <section id="cases" className="py-24 bg-emerald-950/10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-emerald-400 font-medium mb-4">Selected Work</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Case Studies</h2>
          <p className="text-emerald-50/60 max-w-2xl mx-auto">
            Real results from real challenges. No vanity metrics—just revenue impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((caseStudy, index) => (
            <motion.div
              key={caseStudy.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 bg-[#0A0F0C] border border-emerald-900/30 rounded-2xl hover:border-emerald-500/40 transition-all duration-300 overflow-hidden"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-900/40 flex items-center justify-center">
                    <caseStudy.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-emerald-50/30 group-hover:text-emerald-400 transition-colors" />
                </div>

                <p className="text-emerald-400 text-sm font-medium mb-2">{caseStudy.company}</p>
                <h3 className="text-xl font-bold text-white mb-2">{caseStudy.title}</h3>
                
                <div className="mb-4">
                  <span className="text-3xl font-bold text-gradient">{caseStudy.metric}</span>
                  <span className="text-emerald-50/50 text-sm ml-2">{caseStudy.metricLabel}</span>
                </div>

                <p className="text-emerald-50/60 text-sm mb-4 leading-relaxed">
                  {caseStudy.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {caseStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-emerald-950/50 border border-emerald-900/30 text-emerald-200/70 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
