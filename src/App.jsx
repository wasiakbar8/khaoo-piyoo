import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AISection from './components/AISection'
import ReelsSection from './components/ReelsSection'
import FeaturesSection from './components/FeaturesSection'
import StatsSection from './components/StatsSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: 'var(--kp-bg)', color: 'var(--kp-beige)' }}>
      <Navbar />
      <main>
        <Hero />
        <section id="features" className="py-4">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, var(--kp-orange), transparent)', opacity: 0.2 }} />
          </div>
        </section>
        <AISection />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, var(--kp-beige), transparent)', opacity: 0.05 }} />
        </div>
        <ReelsSection />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, var(--kp-beige), transparent)', opacity: 0.05 }} />
        </div>
        <FeaturesSection />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, var(--kp-beige), transparent)', opacity: 0.05 }} />
        </div>
        <StatsSection />
      </main>
      <Footer />
    </div>
  )
}
