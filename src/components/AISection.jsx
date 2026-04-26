import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bot, User, Send, Mic, MapPin, Star } from 'lucide-react'

const conversation = [
  { role: 'user', text: 'Best biryani under Rs. 500?', delay: 0.5 },
  {
    role: 'bot',
    text: 'Great choice! Here are the top picks near you:',
    delay: 1.4,
    cards: [
      { name: 'Karachi Biryani Co.', area: 'Farid Town', rating: 4.8, price: 'Rs. 380', emoji: '🍛' },
      { name: 'Al-Rehman Biryani', area: 'Main Bazaar', rating: 4.6, price: 'Rs. 450', emoji: '🫕' },
    ]
  },
  { role: 'user', text: 'Which is spicier?', delay: 3.2 },
  { role: 'bot', text: 'Karachi Biryani Co. is known for their legendary spicy Sindhi biryani — highly recommended! 🌶️', delay: 4.2 },
]

function ChatBubble({ msg, visible }) {
  const isUser = msg.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
        style={{
          backgroundColor: isUser ? 'color-mix(in srgb, var(--kp-orange) 20%, transparent)' : 'color-mix(in srgb, var(--kp-beige) 10%, transparent)',
          border: `1px solid color-mix(in srgb, ${isUser ? 'var(--kp-orange)' : 'var(--kp-beige)'} 30%, transparent)`
        }}>
        {isUser ? <User size={14} style={{ color: 'var(--kp-orange)' }} /> : <Bot size={14} style={{ color: 'var(--kp-beige)' }} />}
      </div>
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
        <div className="rounded-2xl px-4 py-3 text-sm font-body leading-relaxed"
          style={{
            backgroundColor: isUser ? 'color-mix(in srgb, var(--kp-orange) 15%, transparent)' : 'var(--kp-surface)',
            border: `1px solid color-mix(in srgb, ${isUser ? 'var(--kp-orange)' : 'var(--kp-beige)'} 20%, transparent)`,
            borderRadius: isUser ? '1rem 1rem 0.25rem 1rem' : '1rem 1rem 1rem 0.25rem',
            color: 'var(--kp-beige)'
          }}>
          {msg.text}
        </div>
        {msg.cards && (
          <div className="flex flex-col gap-2 w-full">
            {msg.cards.map((card) => (
              <div key={card.name} className="glass rounded-xl p-3 flex items-center gap-3 cursor-pointer"
                style={{ transition: 'border-color 0.2s' }}>
                <span className="text-2xl">{card.emoji}</span>
                <div className="flex-1">
                  <p className="text-xs font-body font-semibold" style={{ color: 'var(--kp-beige)' }}>{card.name}</p>
                  <p className="text-[11px] flex items-center gap-1" style={{ color: 'var(--kp-muted)' }}>
                    <MapPin size={8} />{card.area}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <Star size={10} style={{ color: 'var(--kp-gold)' }} className="fill-current" />
                    <span className="text-[11px] font-body" style={{ color: 'var(--kp-gold)' }}>{card.rating}</span>
                  </div>
                  <p className="text-[10px] font-body font-semibold" style={{ color: 'var(--kp-orange)' }}>{card.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function AISection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [visible, setVisible] = useState([false, false, false, false])

  useEffect(() => {
    if (!isInView) return
    conversation.forEach((msg, i) => {
      setTimeout(() => {
        setVisible(prev => {
          const next = [...prev]
          next[i] = true
          return next
        })
      }, msg.delay * 1000)
    })
  }, [isInView])

  const quickReplies = ['Restaurant near me', 'Best biryanis', 'Dessert places', 'Budget meals']

  return (
    <section id="ai" ref={ref} className="section-pad relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-3xl"
        style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 5%, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-dark rounded-3xl overflow-hidden"
              style={{ border: '1px solid color-mix(in srgb, var(--kp-orange) 20%, transparent)', boxShadow: '0 0 60px color-mix(in srgb, var(--kp-orange) 8%, transparent), 0 20px 40px rgba(0,0,0,0.2)' }}>

              <div className="px-5 py-4 flex items-center gap-3"
                style={{ borderBottom: '1px solid var(--kp-surface-border)', background: 'linear-gradient(135deg, color-mix(in srgb, var(--kp-orange) 12%, transparent), color-mix(in srgb, var(--kp-orange) 4%, transparent))' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'color-mix(in srgb, var(--kp-orange) 20%, transparent)', border: '1px solid color-mix(in srgb, var(--kp-orange) 30%, transparent)' }}>
                  <Bot size={18} style={{ color: 'var(--kp-orange)' }} />
                </div>
                <div>
                  <p className="font-body font-semibold text-sm" style={{ color: 'var(--kp-beige)' }}>Khaoo Piyoo AI</p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <p className="text-[11px] font-body" style={{ color: 'var(--kp-muted)' }}>Online • Typing...</p>
                  </div>
                </div>
              </div>

              <div className="p-5 flex flex-col gap-4 min-h-[320px]">
                {conversation.map((msg, i) => (
                  <ChatBubble key={i} msg={msg} visible={visible[i]} />
                ))}
              </div>

              <div className="px-5 pb-3 flex flex-wrap gap-2">
                {quickReplies.map((r) => (
                  <button key={r}
                    className="text-[11px] font-body px-3 py-1.5 rounded-full transition-colors"
                    style={{ border: '1px solid color-mix(in srgb, var(--kp-orange) 30%, transparent)', color: 'var(--kp-beige)' }}>
                    {r}
                  </button>
                ))}
              </div>

              <div className="px-4 pb-4">
                <div className="flex items-center gap-2 glass rounded-2xl px-4 py-3">
                  <Mic size={16} style={{ color: 'var(--kp-muted)' }} />
                  <input
                    className="flex-1 bg-transparent text-sm font-body outline-none"
                    style={{ color: 'var(--kp-beige)' }}
                    placeholder="Type your craving..."
                    readOnly
                  />
                  <button className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--kp-orange)' }}>
                    <Send size={14} className="text-white" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4"
              >
                <Bot size={14} style={{ color: 'var(--kp-orange)' }} />
                <span className="text-xs font-body" style={{ color: 'var(--kp-beige)' }}>AI-Powered Assistant</span>
              </motion.div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ color: 'var(--kp-beige)' }}>
                Your Personal<br />
                <span className="text-gradient">Food Genius</span>
              </h2>
              <p className="font-body text-lg leading-relaxed" style={{ color: 'var(--kp-muted)' }}>
                Tell it your cravings, budget, and location. Our AI does the rest — finding the perfect restaurants and meals tailored just for you.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: '🎯', title: 'Personalized Picks', desc: 'Recommendations based on your taste, budget & mood' },
                { icon: '📍', title: 'Location-Aware', desc: 'Finds the best spots near your exact location' },
                { icon: '💬', title: 'Natural Language', desc: 'Just talk to it like you would a friend' },
              ].map((feature) => (
                <div key={feature.title} className="flex gap-4 items-start glass rounded-2xl p-4">
                  <span className="text-2xl">{feature.icon}</span>
                  <div>
                    <p className="font-body font-semibold text-sm" style={{ color: 'var(--kp-beige)' }}>{feature.title}</p>
                    <p className="font-body text-sm" style={{ color: 'var(--kp-muted)' }}>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
