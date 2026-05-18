import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

import billingImg from '../assets/project-billing.png';
import crmImg from '../assets/project-crm.png';
import appImg from '../assets/project-app.png';

const projects = [
  {
    title: 'Nextup Billing Software',
    category: 'Software Development',
    desc: 'A comprehensive invoicing and billing platform designed to automate financial operations for growing businesses.',
    image: billingImg,
  },
  {
    title: 'CRM System',
    category: 'Software Development',
    desc: 'Custom CRM built to optimize lead tracking, pipeline management, and customer engagement workflows.',
    image: crmImg,
  },
  {
    title: 'Mobile App Projects',
    category: 'App Development',
    desc: 'High-performance cross-platform mobile applications tailored for various business verticals and user needs.',
    image: appImg,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.45, ease: 'easeOut' },
  }),
};

const ProjectCard = ({ title, category, desc, image, index }) => (
  <motion.div
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-40px' }}
    className="group rounded-2xl overflow-hidden bg-navy-800/60 border border-white/[0.06] hover:border-sky-500/20 transition-all duration-300 hover:-translate-y-1 flex flex-col"
  >
    {/* Image */}
    <div className="aspect-[16/10] overflow-hidden bg-navy-750 relative">
      <img
        src={image}
        alt={`${title} — project screenshot`}
        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent pointer-events-none" />
    </div>

    {/* Content */}
    <div className="p-6 flex flex-col flex-grow">
      <span className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
        {category}
      </span>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-grow">{desc}</p>

      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors mt-auto"
      >
        View Details
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  </motion.div>
);

const Portfolio = () => (
  <section id="projects" className="py-24 bg-navy-950">
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="section-label justify-center">Our Work</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Featured Projects
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          A look at the platforms, software, and digital products we've built for our clients.
        </p>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} index={i} {...p} />
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
