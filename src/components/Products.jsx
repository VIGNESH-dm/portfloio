import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Search, Share2, BarChart3, Globe, Smartphone, Database, FileText } from 'lucide-react';

/* ─── Digital Marketing Products ─── */
const marketingProducts = [
  {
    title: 'Google Ads Management',
    category: 'Digital Marketing',
    desc: 'Data-driven PPC campaigns with advanced targeting, A/B testing, and real-time optimization to maximize your ROI and drive qualified leads.',
    icon: TrendingUp,
    tags: ['PPC', 'SEM', 'Conversion Tracking'],
    accent: 'from-amber-500/20 to-orange-500/10',
    iconColor: 'text-amber-400',
  },
  {
    title: 'Meta Ads (Facebook & Instagram)',
    category: 'Digital Marketing',
    desc: 'Strategic social media advertising across Facebook and Instagram with audience insights, retargeting, and creative ad design that converts.',
    icon: Share2,
    tags: ['Facebook Ads', 'Instagram Ads', 'Retargeting'],
    accent: 'from-blue-500/20 to-indigo-500/10',
    iconColor: 'text-blue-400',
  },
  {
    title: 'SEO & Organic Growth',
    category: 'Digital Marketing',
    desc: 'Comprehensive SEO strategies including keyword research, on-page optimization, link building, and local SEO to rank higher on search engines.',
    icon: Search,
    tags: ['On-Page SEO', 'Backlinks', 'Local SEO'],
    accent: 'from-emerald-500/20 to-teal-500/10',
    iconColor: 'text-emerald-400',
  },
  {
    title: 'Social Media Marketing',
    category: 'Digital Marketing',
    desc: 'Full-service social media management with content creation, engagement strategies, and analytics to build your brand presence online.',
    icon: BarChart3,
    tags: ['Content Strategy', 'Analytics', 'Brand Growth'],
    accent: 'from-pink-500/20 to-rose-500/10',
    iconColor: 'text-pink-400',
  },
];

/* ─── IT & Software Products ─── */
const itProducts = [
  {
    title: 'Web Development',
    category: 'IT & Software',
    desc: 'High-performance, responsive websites built with modern frameworks like React, Next.js, and Node.js — optimized for speed, SEO, and conversions.',
    icon: Globe,
    tags: ['React.js', 'Next.js', 'Responsive'],
    accent: 'from-violet-500/20 to-purple-500/10',
    iconColor: 'text-violet-400',
  },
  {
    title: 'App Development',
    category: 'IT & Software',
    desc: 'Cross-platform mobile applications for iOS & Android using React Native and Flutter with clean architecture and seamless user experience.',
    icon: Smartphone,
    tags: ['React Native', 'Flutter', 'iOS & Android'],
    accent: 'from-cyan-500/20 to-sky-500/10',
    iconColor: 'text-cyan-400',
  },
  {
    title: 'CRM Systems',
    category: 'IT & Software',
    desc: 'Custom CRM solutions to streamline your sales pipeline, customer management, lead tracking, and business workflows — all in one platform.',
    icon: Database,
    tags: ['Lead Management', 'Pipeline', 'Automation'],
    accent: 'from-orange-500/20 to-amber-500/10',
    iconColor: 'text-orange-400',
    inDev: true,
  },
  {
    title: 'Billing Software',
    category: 'IT & Software',
    desc: 'Automated billing platforms with GST compliance, payment gateway integration, inventory management, and financial reporting dashboards.',
    icon: FileText,
    tags: ['GST Billing', 'Payments', 'Reports'],
    accent: 'from-rose-500/20 to-red-500/10',
    iconColor: 'text-rose-400',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

const ProductCard = ({ title, category, desc, icon: Icon, tags, index, accent, iconColor, inDev }) => (
  <motion.div
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-40px' }}
    className="group relative rounded-2xl overflow-hidden bg-navy-800/60 border border-white/[0.06] hover:border-sky-500/25 transition-all duration-300 hover:-translate-y-1 flex flex-col card-glow"
  >
    {/* Gradient accent corner */}
    <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl ${accent} rounded-bl-full opacity-40 group-hover:opacity-70 transition-opacity duration-500`} />

    <div className="relative z-10 p-7 flex flex-col flex-grow">
      {/* Category badge + In Dev badge */}
      <div className="flex items-center gap-2 mb-5">
        <span className="px-3 py-1 rounded-full text-[0.7rem] font-semibold uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-500/15">
          {category}
        </span>
        {inDev && (
          <span className="px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/20">
            🚧 In Development
          </span>
        )}
      </div>

      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-5.5 h-5.5 ${iconColor}`} />
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-white mb-3">{title}</h3>

      {/* Description */}
      <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-grow">{desc}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {tags.map((tag) => (
          <span key={tag} className="px-2.5 py-1 text-[0.68rem] font-medium text-slate-400 bg-white/[0.04] rounded-md border border-white/[0.06]">
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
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

const Products = () => (
  <section id="products" className="py-24 section-bg-products">
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <p className="section-label justify-center">Our Products & Services</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Digital Marketing & IT Solutions
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          From performance marketing campaigns to custom-built software — 
          explore the full range of products and services we deliver.
        </p>
      </div>

      {/* Digital Marketing Section */}
      <div className="mb-16">
        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <span className="w-8 h-[2px] bg-sky-400 rounded-full" />
          Digital Marketing Solutions
        </h3>
        <p className="text-sm text-slate-500 mb-8 ml-10">Performance-driven marketing services to grow your business online</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {marketingProducts.map((p, i) => (
            <ProductCard key={p.title} index={i} {...p} />
          ))}
        </div>
      </div>

      {/* IT & Software Section */}
      <div>
        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <span className="w-8 h-[2px] bg-violet-400 rounded-full" />
          IT & Software Development
        </h3>
        <p className="text-sm text-slate-500 mb-8 ml-10">Custom-built software solutions for modern businesses</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {itProducts.map((p, i) => (
            <ProductCard key={p.title} index={i + 4} {...p} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Products;
