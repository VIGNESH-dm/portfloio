import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Search } from 'lucide-react';

const ProjectCard = ({ title, category, image, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-3xl"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <span className="text-cyan-400 text-sm font-bold uppercase tracking-wider mb-2 block">{category}</span>
          <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
          
          <div className="flex gap-4">
            <button className="p-3 glass-cyan rounded-full hover:bg-cyan-500 transition-colors">
              <ExternalLink className="w-5 h-5 text-white" />
            </button>
            <button className="p-3 glass rounded-full hover:bg-white/10 transition-colors">
              <Search className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "FinTech Dashboard",
      category: "Software Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "E-Commerce Luxury",
      category: "Website Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "SaaS Analytics Platform",
      category: "Software Development",
      image: "https://images.unsplash.com/photo-1504868584819-f8e905263543?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Featured <span className="text-gradient">Work</span>
            </motion.h2>
            <p className="text-slate-400 text-lg">
              Explore our latest projects where we've helped brands transform their digital presence and achieve record-breaking growth.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="mt-8 md:mt-0 px-8 py-4 glass border border-white/10 rounded-2xl text-white font-bold"
          >
            View All Projects
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
