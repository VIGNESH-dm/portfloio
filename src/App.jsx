import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Founders from './components/Founders'
import WhyChooseUs from './components/WhyChooseUs'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import BubbleCanvas from './effects/BubbleCanvas'
import { motion } from 'framer-motion'

import logo from './assets/logo.jpg'

const Footer = () => (
  <footer className="py-12 bg-navy-950 border-t border-white/5 text-center">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-2">
          <img 
            src={logo} 
            alt="Nextup Network Logo" 
            className="w-10 h-10 object-contain filter brightness-110"
          />
          <span className="text-xl font-bold tracking-tighter text-white">
            NEXTUP<span className="text-cyan-400">NETWORK</span>
          </span>
        </div>
        <p className="text-slate-500 text-sm max-w-md">
          Building the digital infrastructure for tomorrow's leaders. High-end development, marketing, and strategy for ambitious startups.
        </p>
        <div className="flex gap-8 text-slate-400 text-sm">
          <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
        </div>
        <p className="text-slate-600 text-xs mt-4">
          © {new Date().getFullYear()} Nextup Network. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
)

function App() {
  return (
    <div className="bg-navy-900 text-white min-h-screen selection:bg-cyan-500/30 selection:text-cyan-400">
      <BubbleCanvas />
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Portfolio />
        <Founders />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      
      {/* Scroll to Top Hint */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="fixed bottom-8 right-8 z-40 hidden lg:block"
      >
        <div className="w-1 h-12 bg-white/10 rounded-full overflow-hidden relative">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-0 left-0 w-full h-4 bg-cyan-500"
          />
        </div>
      </motion.div>
    </div>
  )
}

export default App
