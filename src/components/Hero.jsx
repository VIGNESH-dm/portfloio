import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, MessageSquare } from 'lucide-react';
import { createBurst } from '../effects/ParticleBurst';

const Hero = () => {
  const handleCTA = (e) => {
    createBurst(e.clientX, e.clientY);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-navy-900">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-10 w-96 h-96 bg-cyan-600/20 blur-[120px] rounded-full animate-float" />
      <div className="absolute bottom-1/4 -right-10 w-96 h-96 bg-cyan-400/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-6">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Empowering Digital Growth
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              We Build <span className="text-gradient">Websites</span>, Software & Grow Your Business <span className="inline-block">Online 🚀</span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
              Affordable and scalable digital solutions for startups and small businesses. We turn your ideas into high-performing digital realities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                onClick={handleCTA}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-8 py-4 bg-cyan-500 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 overflow-hidden shadow-2xl shadow-cyan-500/40"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative">Get Free Consultation</span>
                <ChevronRight className="relative group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                onClick={handleCTA}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 glass text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 border border-white/10 hover:border-cyan-500/50 transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
              >
                <MessageSquare className="text-cyan-400" />
                WhatsApp Now
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16 flex items-center gap-8 text-slate-500"
          >
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">50+</span>
              <span className="text-sm">Projects Delivered</span>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">99%</span>
              <span className="text-sm">Client Satisfaction</span>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">24/7</span>
              <span className="text-sm">Expert Support</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
