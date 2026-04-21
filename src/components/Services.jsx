import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Code, LineChart, ChevronRight } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      whileHover={{ y: -10 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-500" />
      
      <div className="relative glass p-8 rounded-3xl border border-white/10 hover:border-cyan-500/50 transition-all">
        <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
          <Icon className="w-7 h-7 text-cyan-400 group-hover:text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
        <p className="text-slate-400 leading-relaxed mb-6">
          {description}
        </p>
        
        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-cyan-400 font-bold group/btn"
        >
          Get Quote 
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: Layout,
      title: "Website Development",
      description: "High-performance, responsive websites built with modern technologies like React, Next.js, and Tailwind CSS."
    },
    {
      icon: Code,
      title: "Software Development",
      description: "Custom software solutions, CRM systems, and scalable SaaS applications tailored to your business needs."
    },
    {
      icon: LineChart,
      title: "Digital Marketing",
      description: "Data-driven SEO, SEM, and social media strategies to boost your online presence and conversion rates."
    }
  ];

  return (
    <section id="services" className="py-24 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Our <span className="text-gradient">Premium</span> Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            We provide end-to-end digital solutions that help businesses scale, optimize, and dominate their niche.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
