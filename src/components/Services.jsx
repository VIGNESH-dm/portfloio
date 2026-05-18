import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Globe, Smartphone, Database, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: BarChart3,
    title: 'Digital Marketing',
    desc: 'Data-driven SEO, Google & Meta Ads campaigns, and social media strategies that deliver measurable ROI.',
    accent: 'from-sky-500/20 to-blue-500/10',
    iconColor: 'text-sky-400',
  },
  {
    icon: Globe,
    title: 'Web Development',
    desc: 'High-performance, responsive websites built with modern frameworks — optimized for speed and conversions.',
    accent: 'from-violet-500/20 to-purple-500/10',
    iconColor: 'text-violet-400',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    desc: 'Native and cross-platform mobile apps for iOS & Android with clean UX and scalable architecture.',
    accent: 'from-emerald-500/20 to-teal-500/10',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Database,
    title: 'CRM & Software',
    desc: 'Custom CRM systems, billing software, and SaaS platforms tailored to streamline your business operations.',
    accent: 'from-pink-500/20 to-rose-500/10',
    iconColor: 'text-pink-400',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.45, ease: 'easeOut' },
  }),
};

const ServiceCard = ({ icon: Icon, title, desc, accent, iconColor, index }) => (
  <motion.div
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-40px' }}
    className="group relative p-7 rounded-2xl bg-navy-800/60 border border-white/[0.06] hover:border-sky-500/25 transition-all duration-300 hover:-translate-y-1 flex flex-col card-glow overflow-hidden"
  >
    {/* Gradient accent corner */}
    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${accent} rounded-bl-full opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />
    
    <div className="relative z-10">
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>

      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-grow">{desc}</p>

      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors mt-auto"
      >
        Get a Quote
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </a>
    </div>
  </motion.div>
);

const Services = () => (
  <section id="services" className="py-24 section-bg-services">
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <p className="section-label justify-center">What We Do</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Services Built for Growth
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          End-to-end digital solutions that help businesses scale, optimize, and stay ahead of the competition.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => (
          <ServiceCard key={s.title} index={i} {...s} />
        ))}
      </div>
    </div>
  </section>
);

export default Services;
