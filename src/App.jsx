import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { initShield } from './utils/shield'

function App() {
  useEffect(() => {
    initShield()
  }, [])

  return (
    <div className="bg-navy-900 text-slate-200 min-h-screen">
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Products />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
