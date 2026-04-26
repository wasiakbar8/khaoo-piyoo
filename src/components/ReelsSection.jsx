import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Heart, Share2, MessageCircle, Star } from 'lucide-react'

const reels = [
  { id: 1, restaurant: 'Karachi Biryani Co.', dish: 'Sindhi Biryani', likes: '2.4K', views: '18K', rating: 4.8, emoji: '🍛', bg: 'from-orange-900 to-amber-950', tag: 'Trending' },
  { id: 2, restaurant: 'Burger Hub', dish: 'Smash Burger', likes: '1.8K', views: '12K', rating: 4.5, emoji: '🍔', bg: 'from-red-950 to-orange-950', tag: 'New' },
  { id: 3, restaurant: 'Desi Dawat', dish: 'Mutton Karahi', likes: '3.1K', views: '24K', rating: 4.9, emoji: '🥘', bg: 'from-amber-950 to-yellow-950', tag: 'Popular' },
  { id: 4, restaurant: 'Sweet Dreams', dish: 'Gulab Jamun', likes: '956', views: '8K', rating: 4.7, emoji: '🍮', bg: 'from-pink-950 to-rose-950', tag: 'Dessert' },
  { id: 5, restaurant: 'Noodle Bowl', dish: 'Spicy Ramen', likes: '1.2K', views: '9.5K', rating: 4.4, emoji: '🍜', bg: 'from-teal-950 to-cyan-950', tag: 'Asian' },
]

function ReelCard({ reel, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.04, y: -8 }}
      className={`group relative flex-shrink-0 w-48 md:w-52 h-80 rounded-3xl overflow-hidden cursor-pointer snap-center`}
      style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}
    >
      <div className={`absolute inset-0 bg-gradient-to-b ${reel.bg} opacity-90`} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-8xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500">{reel.emoji}</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <div className="absolute top-3 left-3">
        <span className="text-[10px] font-body font-bold px-2 py-1 rounded-full text-white"
          style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 80%, transparent)' }}>
          {reel.tag}
        </span>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
          <Play size={22} className="text-white fill-white ml-1" />
        </div>
      </div>

      <div className="absolute right-3 bottom-24 flex flex-col gap-3">
        {[
          { icon: <Heart size={16} />, count: reel.likes },
          { icon: <MessageCircle size={16} />, count: '84' },
          { icon: <Share2 size={16} />, count: '' },
        ].map((action, i) => (
          <button key={i} className="flex flex-col items-center gap-0.5 text-white hover:text-kp-orange transition-colors">
            {action.icon}
            {action.count && <span className="text-[9px] font-body">{action.count}</span>}
          </button>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex items-center gap-1 mb-1">
          <Star size={10} style={{ color: 'var(--kp-gold)' }} className="fill-current" />
          <span className="text-[10px] font-body" style={{ color: 'var(--kp-gold)' }}>{reel.rating}</span>
          <span className="text-[10px] text-white/50 font-body ml-1">{reel.views} views</span>
        </div>
        <p className="text-white font-body font-bold text-sm leading-tight">{reel.dish}</p>
        <p className="text-white/60 font-body text-[11px]">{reel.restaurant}</p>
        <button className="mt-2 w-full py-1.5 rounded-full text-white text-[11px] font-body font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 80%, transparent)' }}>
          Order Now
        </button>
      </div>
    </motion.div>
  )
}

export default function ReelsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="reels" ref={ref} className="section-pad overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4">
              <span>🎬</span>
              <span className="text-xs font-body" style={{ color: 'var(--kp-beige)' }}>Food Reels</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight" style={{ color: 'var(--kp-beige)' }}>
              Discover Through<br />
              <span className="text-gradient">Short Videos</span>
            </h2>
          </div>
          <p className="font-body text-base max-w-xs" style={{ color: 'var(--kp-muted)' }}>
            Scroll through food content from real restaurants and vloggers near you.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--kp-bg), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--kp-bg), transparent)' }} />

        <div className="flex gap-4 overflow-x-auto no-scrollbar px-12 pb-4 snap-x snap-mandatory">
          {[...reels, ...reels].map((reel, i) => (
            <ReelCard key={`${reel.id}-${i}`} reel={reel} index={i % reels.length} />
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-6">
        <motion.div
          animate={{ x: [-10, 10, -10] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center gap-2 font-body text-xs"
          style={{ color: 'var(--kp-muted)' }}
        >
          ← Scroll to explore more →
        </motion.div>
      </div>
    </section>
  )
}
