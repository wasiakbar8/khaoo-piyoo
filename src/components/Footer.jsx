import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Mail, Instagram, Twitter, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ borderTop: '1px solid var(--kp-surface-border)' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--kp-bg2), transparent)' }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px"
        style={{ background: 'linear-gradient(to right, transparent, var(--kp-orange), transparent)', opacity: 0.2 }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          <div className="lg:col-span-2">
            <div className="flex items-center gap-1 mb-4">
              <span className="font-display text-2xl font-bold text-gradient">Khaoo Piyoo</span>
              <span className="opacity-60 mx-1" style={{ color: 'var(--kp-orange)' }}>,</span>
              <span className="font-display text-2xl font-bold italic" style={{ color: 'var(--kp-beige)' }}>Aesh Karoo</span>
            </div>
            <p className="font-body text-sm leading-relaxed max-w-sm mb-6" style={{ color: 'var(--kp-muted)' }}>
              Pakistan's smartest food discovery and ordering platform. Find the best restaurants near you, powered by AI.
            </p>
            <div className="flex items-center gap-2 font-body text-sm mb-3" style={{ color: 'var(--kp-muted)' }}>
              <MapPin size={14} style={{ color: 'var(--kp-orange)' }} className="flex-shrink-0" />
              <span>COMSATS University, Sahiwal Campus, Punjab</span>
            </div>
            <div className="flex items-center gap-2 font-body text-sm" style={{ color: 'var(--kp-muted)' }}>
              <Mail size={14} style={{ color: 'var(--kp-orange)' }} className="flex-shrink-0" />
              <span>hello@khaoo-piyoo.pk</span>
            </div>
          </div>

          <div>
            <h4 className="font-body font-semibold text-sm mb-4" style={{ color: 'var(--kp-beige)' }}>Product</h4>
            <ul className="space-y-3">
              {['Features', 'AI Assistant', 'For Restaurants', 'Food Reels', 'Pricing'].map((link) => (
                <li key={link}>
                  <a href="#" className="font-body text-sm transition-colors duration-200"
                    style={{ color: 'var(--kp-muted)' }}
                    onMouseEnter={e => e.target.style.color = 'var(--kp-beige)'}
                    onMouseLeave={e => e.target.style.color = 'var(--kp-muted)'}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-body font-semibold text-sm mb-4" style={{ color: 'var(--kp-beige)' }}>Company</h4>
            <ul className="space-y-3">
              {['About', 'Blog', 'Careers', 'Contact', 'Privacy Policy', 'Terms'].map((link) => (
                <li key={link}>
                  <a href="#" className="font-body text-sm transition-colors duration-200"
                    style={{ color: 'var(--kp-muted)' }}
                    onMouseEnter={e => e.target.style.color = 'var(--kp-beige)'}
                    onMouseLeave={e => e.target.style.color = 'var(--kp-muted)'}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--kp-surface-border)' }}>
          <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
            <p className="font-body text-xs" style={{ color: 'var(--kp-muted)' }}>© 2026 Khaoo Piyoo. All rights reserved.</p>
            <span className="hidden md:inline opacity-30" style={{ color: 'var(--kp-muted)' }}>·</span>
            <p className="font-body text-xs" style={{ color: 'var(--kp-muted)' }}>
              Sponsored by{' '}
              <span className="font-semibold" style={{ color: 'var(--kp-orange)' }}>COMSATS University Islamabad, Sahiwal Campus</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-9 h-9 rounded-full glass flex items-center justify-center transition-colors"
                style={{ color: 'var(--kp-muted)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--kp-orange)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--kp-muted)'}
              >
                <Icon size={15} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="font-body text-xs opacity-40" style={{ color: 'var(--kp-muted)' }}>
            Developed by Abdullah Rafiq & Malik Ali Raza · BS Computer Science (2022–2026)
          </p>
        </div>
      </div>
    </footer>
  )
}
