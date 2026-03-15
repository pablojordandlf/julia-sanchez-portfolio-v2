'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Strategy & Leadership',
      skills: ['GTM Strategy', 'Team Building', 'Budget Management', 'Board Reporting', 'Revenue Planning']
    },
    {
      title: 'Growth & Acquisition',
      skills: ['Performance Marketing', 'SEO/SEM', 'ABM', 'Conversion Optimization', 'Landing Pages']
    },
    {
      title: 'Operations & Analytics',
      skills: ['Marketing Automation', 'Attribution Modeling', 'CRM Management', 'Data Analysis', 'Reporting']
    },
    {
      title: 'Content & Brand',
      skills: ['B2B Content Strategy', 'Thought Leadership', 'PR & Communications', 'Event Marketing', 'Employer Branding']
    }
  ]

  return (
    <section id="skills" className="py-24 bg-[#0A0F0C]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-emerald-400 font-medium mb-4">Expertise</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Skills & Capabilities</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 bg-emerald-950/20 border border-emerald-900/30 rounded-2xl"
            >
              <h3 className="text-white font-semibold mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-emerald-50/60 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
