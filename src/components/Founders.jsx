import React from 'react';
import { motion } from 'framer-motion';
import founderImg from '../assets/founder.jpg';
import cofounderImg from '../assets/cofounder.jpg';

const founders = [
  {
    name: 'Gowtham Karthikeyan',
    role: 'Founder & CEO',
    bio: 'Leading the strategic vision and growth of Nextup Network. Specializing in scaling businesses through innovative digital solutions.',
    image: founderImg,
  },
  {
    name: 'Vignesh',
    role: 'Co-founder',
    bio: 'Driving technical excellence and product development. Dedicated to building high-quality software architectures and scalable systems.',
    image: cofounderImg,
  },
];

const FounderCard = ({ name, role, bio, image, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ delay: index * 0.15, duration: 0.5, ease: 'easeOut' }}
    className="flex flex-col items-center text-center group"
  >
    <div className="relative w-56 h-56 sm:w-64 sm:h-64 mb-7">
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-sky-500/30 via-violet-500/20 to-emerald-500/20 opacity-60 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
      <div className="relative w-full h-full overflow-hidden rounded-2xl border border-white/[0.1] bg-navy-800 shadow-2xl shadow-sky-500/5">
        <img
          src={image}
          alt={`${name} — ${role}`}
          className="w-full h-full object-cover object-top"
          loading="lazy"
          width="256"
          height="256"
          style={{
            filter: 'saturate(1.6) contrast(1.1) brightness(1.08) hue-rotate(-10deg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 via-transparent to-transparent pointer-events-none" />
      </div>
    </div>
    <h3 className="text-2xl font-bold text-white mb-1">{name}</h3>
    <p className="text-sm font-semibold bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent mb-3">{role}</p>
    <p className="text-sm text-slate-400 max-w-xs leading-relaxed">{bio}</p>
  </motion.div>
);

const Founders = () => (
  <section id="founders" className="py-24 section-bg-founders">
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <p className="section-label justify-center">Leadership</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Meet the Founders
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          The people behind Nextup Network — driving innovation in digital marketing and software development.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 max-w-4xl mx-auto">
        {founders.map((f, i) => (
          <FounderCard key={f.name} index={i} {...f} />
        ))}
      </div>
    </div>
  </section>
);

export default Founders;
