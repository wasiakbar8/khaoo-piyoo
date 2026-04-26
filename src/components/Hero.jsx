import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, MapPin, Star } from 'lucide-react'

const stagger = {
  container: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 1.2 }
    }
  },
  item: {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  }
}

function PhoneMockup() {
  return (
    <div className="relative w-64 md:w-72 lg:w-80 mx-auto">
      <div className="absolute inset-0 rounded-full blur-3xl scale-150"
        style={{ background: 'rgba(var(--kp-orange), 0.15)', backgroundColor: 'color-mix(in srgb, var(--kp-orange) 15%, transparent)' }} />

      <div className="relative rounded-[2.5rem] border overflow-hidden shadow-2xl"
        style={{
          background: 'linear-gradient(to bottom, var(--kp-brown), var(--kp-bg2))',
          borderColor: 'var(--kp-surface-border)',
          boxShadow: '0 0 60px color-mix(in srgb, var(--kp-orange) 20%, transparent), inset 0 1px 0 rgba(255,255,255,0.1)'
        }}>
        {/* Status bar */}
        <div className="flex justify-between items-center px-6 pt-4 pb-2">
          <span className="text-xs font-body opacity-60" style={{ color: 'var(--kp-beige)' }}>11:31 PM</span>
          <div className="flex gap-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-1 rounded-sm opacity-60" style={{ height: 4 + i * 3, backgroundColor: 'var(--kp-beige)' }} />
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="px-5 pb-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-body" style={{ color: 'var(--kp-muted)' }}>Deliver to</p>
            <p className="text-sm font-body font-semibold flex items-center gap-1" style={{ color: 'var(--kp-beige)' }}>
              <MapPin size={10} style={{ color: 'var(--kp-orange)' }} />
              Renala Khurd
            </p>
          </div>
          <div className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 20%, transparent)', border: '1px solid color-mix(in srgb, var(--kp-orange) 30%, transparent)' }}>
            <Sparkles size={14} style={{ color: 'var(--kp-orange)' }} />
          </div>
        </div>

        {/* Search bar */}
        <div className="mx-4 mb-4 rounded-xl px-3 py-2"
          style={{ backgroundColor: 'var(--kp-surface)', border: '1px solid var(--kp-surface-border)' }}>
          <p className="text-xs font-body" style={{ color: 'var(--kp-muted)' }}>🔍 Search restaurants or dishes...</p>
        </div>

        {/* Promo banner */}
        <div className="mx-4 mb-4 rounded-2xl p-4 overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #ff7a18, #e05a00)' }}>
          <div className="absolute right-3 top-3 w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-2xl">🍔</div>
          <span className="inline-block text-[9px] bg-white/20 rounded-full px-2 py-0.5 text-white font-body mb-1">SPECIAL OFFER</span>
          <p className="text-white font-display font-bold text-lg leading-tight">Get 40% OFF<br/>on first order</p>
          <button className="mt-2 bg-white text-[10px] font-body font-bold px-3 py-1 rounded-full"
            style={{ color: 'var(--kp-orange)' }}>Order Now</button>
        </div>

        {/* Category chips */}
        <div className="px-4 mb-3">
          <p className="text-xs font-body font-semibold mb-2" style={{ color: 'var(--kp-beige)' }}>What's on your mind?</p>
          <div className="grid grid-cols-4 gap-2">
            {[['🍕', 'Pizza'], ['🍔', 'Burger'], ['🍜', 'Noodles'], ['🍰', 'Dessert']].map(([icon, label]) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: 'var(--kp-surface)', border: '1px solid var(--kp-surface-border)' }}>{icon}</div>
                <span className="text-[9px] font-body" style={{ color: 'var(--kp-muted)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Restaurants near */}
        <div className="px-4 pb-4">
          <p className="text-xs font-body font-semibold mb-2" style={{ color: 'var(--kp-beige)' }}>Restaurants Near You</p>
          {[
            { name: 'Karachi Biryani', cuisine: 'Pakistani', rating: 4.8, time: '25 min' },
            { name: 'Burger Hub', cuisine: 'Fast Food', rating: 4.5, time: '15 min' },
          ].map((r) => (
            <div key={r.name} className="flex items-center gap-3 py-2 last:border-0"
              style={{ borderBottom: '1px solid var(--kp-surface-border)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs"
                style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 20%, transparent)' }}>🍽️</div>
              <div className="flex-1">
                <p className="text-[11px] font-body font-semibold" style={{ color: 'var(--kp-beige)' }}>{r.name}</p>
                <p className="text-[9px]" style={{ color: 'var(--kp-muted)' }}>{r.cuisine} • {r.time}</p>
              </div>
              <div className="flex items-center gap-0.5">
                <Star size={8} style={{ color: 'var(--kp-gold)' }} className="fill-current" />
                <span className="text-[9px] font-body" style={{ color: 'var(--kp-gold)' }}>{r.rating}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom nav */}
        <div className="px-4 py-3 flex justify-around" style={{ borderTop: '1px solid var(--kp-surface-border)' }}>
          {['🏠', '❤️', '▶️', '🛍️', '👤'].map((icon, i) => (
            <div key={i} className={`text-base ${i === 0 ? 'opacity-100' : 'opacity-40'}`}>{icon}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 8%, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--kp-gold) 5%, transparent)' }} />
      </div>

      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute w-px" style={{
            left: `${15 + i * 18}%`, height: '100%', top: 0,
            background: 'linear-gradient(to bottom, transparent, var(--kp-orange), transparent)'
          }} />
        ))}
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <motion.div
            variants={stagger.container}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            <motion.div variants={stagger.item} className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <Sparkles size={14} style={{ color: 'var(--kp-orange)' }} />
              <span className="text-xs font-body" style={{ color: 'var(--kp-beige)' }}>AI-Powered Food Discovery</span>
            </motion.div>

            <motion.h1 variants={stagger.item}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
              <span style={{ color: 'var(--kp-beige)' }}>Discover.</span>
              <br />
              <span className="text-gradient">Compare.</span>
              <br />
              <span className="italic" style={{ color: 'var(--kp-beige)' }}>Eat.</span>
            </motion.h1>

            <motion.p variants={stagger.item}
              className="font-body text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
              style={{ color: 'var(--kp-muted)' }}>
              The universal food ecosystem powered by AI. Find the best restaurants near you, compare prices, and order with confidence.
            </motion.p>

            <motion.div variants={stagger.item} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#features"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-body font-semibold text-base transition-all duration-300 glow-orange"
                style={{ backgroundColor: 'var(--kp-orange)' }}
              >
                Explore Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#ai"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full glass font-body font-semibold text-base transition-all duration-300"
                style={{ color: 'var(--kp-beige)', border: '1px solid color-mix(in srgb, var(--kp-orange) 30%, transparent)' }}
              >
                Try AI Assistant
              </a>
            </motion.div>

            <motion.div variants={stagger.item} className="mt-12 flex gap-8 justify-center lg:justify-start">
              {[['10K+', 'Users'], ['500+', 'Restaurants'], ['4.9★', 'Rating']].map(([val, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl font-bold text-gradient">{val}</p>
                  <p className="text-xs font-body" style={{ color: 'var(--kp-muted)' }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: 15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center relative"
            style={{ perspective: '1000px' }}
          >
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <PhoneMockup />
            </motion.div>

            <motion.div
              className="absolute -left-4 top-20 glass rounded-2xl px-3 py-2 flex items-center gap-2"
              animate={{ x: [-4, 4, -4], y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <span className="text-lg">🤖</span>
              <div>
                <p className="text-[10px] font-body font-semibold" style={{ color: 'var(--kp-beige)' }}>AI Chatbot</p>
                <p className="text-[9px]" style={{ color: 'var(--kp-muted)' }}>Smart recommendations</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-2 bottom-24 glass rounded-2xl px-3 py-2 flex items-center gap-2"
              animate={{ x: [4, -4, 4], y: [0, 4, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <span className="text-lg">🎬</span>
              <div>
                <p className="text-[10px] font-body font-semibold" style={{ color: 'var(--kp-beige)' }}>Food Reels</p>
                <p className="text-[9px]" style={{ color: 'var(--kp-muted)' }}>Discover trending spots</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: '1px solid color-mix(in srgb, var(--kp-muted) 40%, transparent)' }}
        >
          <div className="w-1 h-2 rounded-full" style={{ backgroundColor: 'var(--kp-orange)' }} />
        </motion.div>
        <span className="text-[10px] font-body" style={{ color: 'var(--kp-muted)' }}>Scroll</span>
      </motion.div>
    </section>
  )
}
