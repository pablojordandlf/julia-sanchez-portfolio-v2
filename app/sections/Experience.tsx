'use client'

import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      company: 'Teamtailor',
      role: 'Marketing Director Iberia & Italy',
      period: '2023 - Present',
      description: 'Leading marketing strategy for ATS leader across Iberia and Italian markets. Focus on enterprise acquisition and partner channel development.',
      achievements: ['40% pipeline growth', 'Enterprise segment expansion', 'Partner program launch']
    },
    {
      company: 'TheFork',
      role: 'Senior Marketing Manager',
      period: '2021 - 2023',
      description: 'Drove B2B marketing for restaurant SaaS platform. Managed multi-channel campaigns and marketing operations.',
      achievements: ['Restaurant acquisition campaigns', 'CRM optimization', 'Marketing automation']
    },
    {
      company: 'WeRoad',
      role: 'Head of Growth',
      period: '2019 - 2021',
      description: 'Led growth marketing for travel scale-up. Reduced CAC by 23% through channel optimization and creative testing.',
      achievements: ['23% CAC reduction', 'Attribution model implementation', 'Growth team building']
    },
    {
      company: 'Tiller Systems',
      role: 'Marketing Manager Southern Europe',
      period: '2016 - 2019',
      description: 'Launched iPad POS solution in Italian market. Opened 300+ points of sale in 18 months.',
      achievements: ['300+ POS launched', 'Market entry strategy', 'Local team hiring']
    }
  ]

  return (
    <section id="experience" className="py-24 bg-[#0A0F0C]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-emerald-400 font-medium mb-4">Career Path</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-emerald-900/50 lg:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-start gap-8 mb-12 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-emerald-500 border-4 border-[#0A0F0C] lg:-translate-x-1.5 mt-2" />

              {/* Content */}
              <div className={`ml-12 lg:ml-0 lg:w-[calc(50%-2rem)] ${
                index % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'
              }`}>
                <div className="p-6 bg-emerald-950/30 border border-emerald-900/30 rounded-2xl hover:border-emerald-500/30 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2 text-emerald-400 text-sm font-medium">
                    <Briefcase className="w-4 h-4" />
                    {exp.period}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.company}</h3>
                  <p className="text-emerald-300 font-medium mb-3">{exp.role}</p>
                  <p className="text-emerald-50/60 text-sm mb-4">{exp.description}</p>
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                    {exp.achievements.map((achievement) => (
                      <span
                        key={achievement}
                        className="px-3 py-1 text-xs bg-emerald-900/40 text-emerald-200 rounded-full"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
