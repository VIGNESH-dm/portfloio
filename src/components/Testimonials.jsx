import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ name, role, text, rating, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="glass p-8 rounded-3xl border border-white/5 relative group"
  >
    <Quote className="absolute top-6 right-6 w-10 h-10 text-cyan-500/10 group-hover:text-cyan-500/20 transition-colors" />
    
    <div className="flex gap-1 mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
      ))}
    </div>

    <p className="text-slate-300 text-lg leading-relaxed mb-6 italic">
      "{text}"
    </p>

    <div>
      <h4 className="text-white font-bold">{name}</h4>
      <p className="text-slate-500 text-sm">{role}</p>
    </div>
  </motion.div>
);

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "CEO of TechFlow",
      text: "Nextup Network transformed our aging website into a modern lead-generation machine. Their attention to detail is unmatched.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Founder of Alpha Labs",
      text: "The software solution they built for us has automated 60% of our manual tasks. Truly a game-changer for our productivity.",
      rating: 5
    },
    {
      name: "Alex Rivera",
      role: "Marketing Director",
      text: "Professional, fast, and creative. They understood our brand voice perfectly and delivered beyond expectations.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our <span className="text-gradient">Clients Say</span></h2>
          <p className="text-slate-400 text-lg">Don't just take our word for it—hear from the businesses we've helped grow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <TestimonialCard key={i} {...review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
