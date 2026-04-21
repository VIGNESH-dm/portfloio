import React from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, MessageCircle, MapPin, Mail } from 'lucide-react';
import { createBurst } from '../effects/ParticleBurst';

const Contact = () => {
  const handleBurst = (e) => {
    createBurst(e.clientX, e.clientY);
  };

  return (
    <section id="contact" className="py-24 bg-navy-900 overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/5 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-bold text-white mb-8"
            >
              Let's Build Something <span className="text-gradient">Extraordinary</span>
            </motion.h2>
            <p className="text-slate-400 text-lg mb-12 max-w-md">
              Have a project in mind? Reach out to us and let's discuss how we can help you achieve your digital goals.
            </p>

            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email Us", value: "hello@nextupnetwork.com" },
                { icon: Phone, label: "Call Us", value: "+91 98765 43210" },
                { icon: MapPin, label: "Visit Us", value: "Bengaluru, India" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-center"
                >
                  <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center border border-white/10">
                    <item.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm">{item.label}</p>
                    <p className="text-white font-bold">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 pt-12 border-t border-white/5">
              <p className="text-white font-bold mb-4">Follow Our Journey</p>
              <div className="flex gap-4">
                {['LinkedIn', 'Twitter', 'Instagram'].map((social) => (
                  <button key={social} className="px-4 py-2 glass rounded-xl text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass p-10 rounded-[2rem] border border-white/10 shadow-2xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-navy-800/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(34,211,238,0.1)] transition-all"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+91 00000 00000" 
                    className="w-full bg-navy-800/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 ml-1">Service Needed</label>
                  <select className="w-full bg-navy-800/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all appearance-none">
                    <option>Website Design</option>
                    <option>App Development</option>
                    <option>Digital Marketing</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="Tell us about your project..."
                  className="w-full bg-navy-800/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-all resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <motion.button
                  onClick={handleBurst}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-8 py-4 bg-cyan-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </motion.button>
                <motion.button
                  onClick={handleBurst}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 glass border border-white/10 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:border-cyan-500/50 transition-all"
                >
                  <MessageCircle className="w-5 h-5 text-cyan-400" />
                  WhatsApp
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
