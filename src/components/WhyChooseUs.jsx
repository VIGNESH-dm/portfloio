import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Target, Users } from 'lucide-react';

const Feature = ({ icon: Icon, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="flex gap-6 p-6 rounded-3xl glass border border-white/5 hover:border-cyan-500/30 transition-all group"
  >
    <div className="flex-shrink-0 w-12 h-12 bg-cyan-500/10 rounded-2xl flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500 transition-colors">
      <Icon className="w-6 h-6 text-cyan-400 group-hover:text-white" />
    </div>
    <div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "We optimized our workflow to deliver high-quality solutions in record time without compromising quality."
    },
    {
      icon: Shield,
      title: "Secure & Scalable",
      description: "Our solutions are built with security first, ensuring your data is safe and your app can grow with you."
    },
    {
      icon: Target,
      title: "Custom Solutions",
      description: "No templates. We build everything from scratch to match your unique business requirements perfectly."
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "We maintain 24/7 communication channels to ensure you're always updated on your project's progress."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white mb-8"
            >
              Why Choose <span className="text-gradient">Nextup Network?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-slate-400 text-lg mb-10"
            >
              We don't just build software; we build growth engines. Our team combines technical excellence with business strategy to provide solutions that actually convert.
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl text-cyan-400 font-bold hover:bg-cyan-500 hover:text-white transition-all"
            >
              Learn More About Us
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, i) => (
              <Feature key={i} {...reason} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
