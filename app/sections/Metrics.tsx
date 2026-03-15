'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Metrics() {
  const metrics = [
    { value: 9, suffix: '+', label: 'Years in B2B SaaS', desc: 'From startup to scale-up' },
    { value: 3, suffix: '', label: 'Markets Led', desc: 'Iberia, Italy & LATAM' },
    { value: 23, suffix: '%', label: 'CAC Reduction', desc: 'At WeRoad through optimization' },
    { value: 300, suffix: '+', label: 'Points of Sale', desc: 'Launched for Tiller Italy' },
    { value: 15, suffix: '+', label: 'Team Members', desc: 'Built and led across companies' },
    { value: 40, suffix: '%', label: 'Pipeline Growth', desc: 'Average YoY increase' },
  ]

  return (
    <section className="py-20 bg-emerald-950/20 border-y border-emerald-900/20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Track Record</h2>
          <p className="text-emerald-50/60">Numbers that speak louder than buzzwords</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center p-6 bg-[#0A0F0C]/50 border border-emerald-900/30 rounded-2xl"
            >
              <div className="text-4xl lg:text-5xl font-bold text-gradient mb-2">
                <Counter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-white font-medium mb-1">{metric.label}</div>
              <div className="text-emerald-50/50 text-sm">{metric.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
