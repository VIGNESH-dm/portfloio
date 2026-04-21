import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Code, Palette, Cpu, BarChart, Terminal } from 'lucide-react';
import ceoImg from '../assets/ceo.png';
import ctoImg from '../assets/cto.png';

const OrbitIcon = ({ Icon, index, total }) => {
  const angle = (index / total) * 2 * Math.PI;
  const radius = 180;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      animate={{
        x: [Math.cos(angle) * radius, Math.cos(angle + 2 * Math.PI) * radius],
        y: [Math.sin(angle) * radius, Math.sin(angle + 2 * Math.PI) * radius],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }}
      className="absolute p-3 glass-cyan rounded-full border border-cyan-500/30 z-20"
    >
      <Icon className="w-5 h-5 text-cyan-400" />
    </motion.div>
  );
};

const Founders = () => {
  const orbitIcons = [Globe, Code, Palette, Cpu, BarChart, Terminal];

  return (
    <section id="founders" className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            MEET OUR <span className="text-gradient">FOUNDERS</span>
          </motion.h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            The visionary minds behind Nextup Network, dedicated to building the future of digital solutions.
          </p>
        </div>

        <div className="relative flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
          {/* Orbiting Icons Container */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none hidden md:flex">
            <div className="w-[400px] h-[400px] border border-cyan-500/10 rounded-full animate-spin-slow" />
            {orbitIcons.map((Icon, i) => (
              <OrbitIcon key={i} Icon={Icon} index={i} total={orbitIcons.length} />
            ))}
          </div>

          {/* Founder 1 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="group relative z-10"
          >
            <div className="relative w-64 h-80 rounded-3xl overflow-hidden glass border-2 border-cyan-500/20 group-hover:border-cyan-500/50 transition-all duration-500">
              <img src={ceoImg} alt="Gowtham Karthikeyan" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent opacity-60" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold text-white">Gowtham Karthikeyan</h3>
              <p className="text-cyan-400 font-medium">CEO & Founder</p>
            </div>
          </motion.div>

          {/* Curved Arrow (Desktop) */}
          <div className="hidden md:block w-32 relative">
             <motion.svg width="120" height="60" viewBox="0 0 120 60" fill="none">
                <motion.path 
                  d="M10 30C40 10 80 10 110 30" 
                  stroke="url(#gradient-arrow)" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
                <defs>
                  <linearGradient id="gradient-arrow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
             </motion.svg>
          </div>

          {/* Founder 2 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="group relative z-10"
          >
            <div className="relative w-64 h-80 rounded-3xl overflow-hidden glass border-2 border-cyan-500/20 group-hover:border-cyan-500/50 transition-all duration-500">
              <img src={ctoImg} alt="Aryan Raj" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent opacity-60" />
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold text-white">Aryan Raj</h3>
              <p className="text-cyan-400 font-medium">CTO (Placeholder)</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Founders;
