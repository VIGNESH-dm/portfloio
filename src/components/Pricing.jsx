import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { createBurst } from '../effects/ParticleBurst';

const PricingCard = ({ title, price, features, isPopular, index }) => {
  const handleCTA = (e) => {
    createBurst(e.clientX, e.clientY);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className={`relative p-8 rounded-3xl border transition-all duration-500 flex flex-col h-full ${
        isPopular ? 'glass-cyan border-cyan-500 shadow-[0_0_40px_rgba(34,211,238,0.1)]' : 'glass border-white/10'
      }`}
    >
      {isPopular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-500 text-white text-xs font-bold rounded-full uppercase tracking-widest">
          Most Popular
        </span>
      )}
      
      <div className="mb-8">
        <h3 className="text-xl font-bold text-slate-400 mb-2">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-white">${price}</span>
          <span className="text-slate-500">/one-time</span>
        </div>
      </div>

      <ul className="space-y-4 mb-10 flex-grow">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-3 text-slate-300">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center">
              <Check className="w-3 h-3 text-cyan-400" />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      <motion.button
        onClick={handleCTA}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-full py-4 rounded-xl font-bold transition-all ${
          isPopular ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20' : 'glass border border-white/10 text-white hover:bg-white/5'
        }`}
      >
        Choose Plan
      </motion.button>
    </motion.div>
  );
};

const Pricing = () => {
  const plans = [
    {
      title: "Starter",
      price: "199",
      features: ["Single Page Website", "Responsive Design", "Basic SEO Setup", "1 Month Support", "Free Domain"]
    },
    {
      title: "Pro",
      price: "499",
      isPopular: true,
      features: ["Up to 5 Pages", "Custom UI/UX Design", "Advanced SEO", "3 Months Support", "Analytics Integration", "Fast Delivery"]
    },
    {
      title: "Premium",
      price: "999",
      features: ["Unlimited Pages", "Custom Software Sol.", "E-commerce Features", "Lifetime Support", "Marketing Strategy", "Dedicated Account Manager"]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Simple <span className="text-gradient">Pricing</span></h2>
          <p className="text-slate-400 text-lg">No hidden fees. Choose the plan that fits your business stage.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
