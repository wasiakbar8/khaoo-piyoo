import React, { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function useCountUp(target, duration, start) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [start, target, duration])
  return count
}

function StatCard({ value, suffix, label, emoji, delay, start }) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''))
  const count = useCountUp(numericValue, 2, start)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={start ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-3xl p-8 text-center relative overflow-hidden group"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(ellipse at center, color-mix(in srgb, var(--kp-orange) 8%, transparent) 0%, transparent 70%)' }} />
      <div className="text-4xl mb-3">{emoji}</div>
      <div className="font-display text-5xl md:text-6xl font-black text-gradient mb-1">
        {count.toLocaleString()}{suffix}
      </div>
      <p className="font-body text-base" style={{ color: 'var(--kp-muted)' }}>{label}</p>
    </motion.div>
  )
}

const stats = [
  { value: '10000', suffix: '+', label: 'Happy Users', emoji: '😋', delay: 0 },
  { value: '500', suffix: '+', label: 'Restaurants Listed', emoji: '🍽️', delay: 0.15 },
  { value: '50000', suffix: '+', label: 'Orders Placed', emoji: '📦', delay: 0.3 },
  { value: '4', suffix: '.9★', label: 'Average Rating', emoji: '⭐', delay: 0.45 },
]

export default function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="stats" ref={ref} className="section-pad relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--kp-orange), transparent)', opacity: 0.3 }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-3" style={{ color: 'var(--kp-beige)' }}>
            Numbers That <span className="text-gradient">Matter</span>
          </h2>
          <p className="font-body text-lg" style={{ color: 'var(--kp-muted)' }}>Real impact, real people, real food.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} start={isInView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-14 glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20"
            style={{ background: 'radial-gradient(ellipse at center, color-mix(in srgb, var(--kp-orange) 30%, transparent) 0%, transparent 70%)' }} />
          <div className="relative z-10">
            <p className="font-display text-2xl md:text-3xl font-bold italic mb-4 max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--kp-beige)' }}>
              "Khaoo Piyoo has completely changed how I find restaurants. The AI recommendations are spot-on every time!"
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 20%, transparent)', border: '1px solid color-mix(in srgb, var(--kp-orange) 30%, transparent)' }}>👤</div>
              <div className="text-left">
                <p className="font-body font-semibold text-sm" style={{ color: 'var(--kp-beige)' }}>Ahmad Hassan</p>
                <p className="font-body text-xs" style={{ color: 'var(--kp-muted)' }}>User from Renala Khurd</p>
              </div>
              <div className="ml-4 flex gap-0.5">
                {[...Array(5)].map((_, i) => <span key={i} className="text-sm" style={{ color: 'var(--kp-gold)' }}>★</span>)}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
