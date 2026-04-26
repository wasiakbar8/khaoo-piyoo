import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Megaphone, TrendingUp, BarChart3, Zap, ChefHat, Globe } from 'lucide-react'

const features = [
  { icon: Megaphone, title: 'Free Marketing', desc: 'List your restaurant at zero cost. Reach thousands of hungry customers in your area without any marketing budget.', accent: '#ff7a18', emoji: '📢' },
  { icon: TrendingUp, title: 'AI Visibility', desc: 'Our AI assistant recommends your restaurant to customers matching your cuisine, price range, and location.', accent: '#facc15', emoji: '🚀' },
  { icon: BarChart3, title: 'Customer Insights', desc: 'Access powerful analytics — track orders, understand peak hours, and know your most popular dishes.', accent: '#a78bfa', emoji: '📊' },
  { icon: Zap, title: 'Instant Orders', desc: 'Receive and manage orders in real-time. Accept or reject with one tap. No delays, no confusion.', accent: '#34d399', emoji: '⚡' },
  { icon: ChefHat, title: 'Menu Management', desc: 'Update your menu, prices, and specials anytime. Changes go live instantly for all your customers.', accent: '#f87171', emoji: '🍽️' },
  { icon: Globe, title: 'Promotional Reels', desc: 'Upload short video reels of your dishes. Let the food speak for itself and go viral in your city.', accent: '#38bdf8', emoji: '🎬' },
]

function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass rounded-3xl p-6 relative overflow-hidden group cursor-pointer transition-all duration-300"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
        style={{ background: `radial-gradient(ellipse at top left, ${feature.accent}15 0%, transparent 70%)` }} />
      <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}, transparent)` }} />

      <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-xl"
        style={{ background: `${feature.accent}20`, border: `1px solid ${feature.accent}30` }}>
        {feature.emoji}
      </div>

      <h3 className="font-display text-lg font-bold mb-2" style={{ color: 'var(--kp-beige)' }}>{feature.title}</h3>
      <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--kp-muted)' }}>{feature.desc}</p>

      <div className="mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="text-xs font-body" style={{ color: feature.accent }}>Learn more</span>
        <span style={{ color: feature.accent }}>→</span>
      </div>
    </motion.div>
  )
}

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="restaurants" ref={ref} className="section-pad relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--kp-gold) 5%, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 5%, transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4">
            <ChefHat size={14} style={{ color: 'var(--kp-orange)' }} />
            <span className="text-xs font-body" style={{ color: 'var(--kp-beige)' }}>For Restaurant Owners</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--kp-beige)' }}>
            Grow Your Business<br />
            <span className="text-gradient">With Us</span>
          </h2>
          <p className="font-body text-lg max-w-2xl mx-auto" style={{ color: 'var(--kp-muted)' }}>
            Whether you're a street food stall or a fine dining restaurant — Khaoo Piyoo gives you the digital presence you deserve.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a href="#" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-semibold transition-all duration-300"
            style={{ border: '1px solid color-mix(in srgb, var(--kp-orange) 40%, transparent)', color: 'var(--kp-beige)' }}>
            Register Your Restaurant
            <span style={{ color: 'var(--kp-orange)' }}>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
