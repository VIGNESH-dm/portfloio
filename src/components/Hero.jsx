import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

/* ─── SVG Icons for Bubbles ─── */
const GoogleAdsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M3.27 9.22L10.23 20.78C11.14 22.27 12.95 22.74 14.27 21.97C15.59 21.2 16.06 19.39 15.15 17.9L8.19 6.34C7.28 4.85 5.47 4.38 4.15 5.15C2.83 5.92 2.36 7.73 3.27 9.22Z" fill="#FBBC04"/>
    <path d="M15.73 9.22L8.77 20.78C7.86 22.27 8.33 24.08 9.65 24.85C10.97 25.62 12.78 25.15 13.69 23.66L20.65 12.1C21.56 10.61 21.09 8.8 19.77 8.03C18.45 7.26 16.64 7.73 15.73 9.22Z" fill="#4285F4"/>
    <circle cx="6" cy="19.5" r="3.5" fill="#34A853"/>
  </svg>
);

const MetaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="url(#metaGrad)"/>
    <path d="M15.5 8.5c-1.5 0-2.5 1.2-3.5 3-1-1.8-2-3-3.5-3C6.5 8.5 5 10.5 5 13c0 2 1 3.5 3 3.5 1.5 0 2.5-1.2 3.5-3 1 1.8 2 3 3.5 3 2 0 3-1.5 3-3.5 0-2.5-1.5-4.5-2.5-4.5z" fill="white"/>
    <defs>
      <linearGradient id="metaGrad" x1="2" y1="2" x2="22" y2="22">
        <stop stopColor="#0668E1"/>
        <stop offset="1" stopColor="#1877F2"/>
      </linearGradient>
    </defs>
  </svg>
);

const ReactIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="2.5" fill="#61DAFB"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(0 12 12)"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(60 12 12)"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(120 12 12)"/>
  </svg>
);

const SEOIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="8"/>
    <path d="M21 21l-4.35-4.35"/>
    <path d="M8 11h6M11 8v6"/>
  </svg>
);

const NodeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" fill="#339933" opacity="0.9"/>
    <path d="M12 22V12L3 7" stroke="white" strokeWidth="0.5" opacity="0.3"/>
    <path d="M12 12l9-5" stroke="white" strokeWidth="0.5" opacity="0.3"/>
    <text x="7" y="15" fill="white" fontSize="7" fontWeight="bold">N</text>
  </svg>
);

const CRMIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87"/>
    <path d="M16 3.13a4 4 0 010 7.75"/>
  </svg>
);

/* ─── WhatsApp Icon (green) ─── */
const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

/* ─── Tool Bubbles ─── */
const bubbles = [
  { label: 'Google Ads', x: '8%',  y: '22%', delay: 0,   icon: GoogleAdsIcon },
  { label: 'SEO',        x: '5%',  y: '55%', delay: 1.5, icon: SEOIcon },
  { label: 'React',      x: '82%', y: '18%', delay: 0.8, icon: ReactIcon },
  { label: 'Meta Ads',   x: '85%', y: '52%', delay: 2.2, icon: MetaIcon },
  { label: 'CRM',        x: '14%', y: '78%', delay: 1.2, icon: CRMIcon },
  { label: 'Node.js',    x: '78%', y: '80%', delay: 0.4, icon: NodeIcon },
];

const ToolBubble = ({ label, x, y, delay, icon: Icon }) => (
  <div
    className="absolute hidden lg:flex items-center px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.07] text-[0.78rem] font-medium text-slate-300 animate-float-slow select-none pointer-events-none"
    style={{ left: x, top: y, animationDelay: `${delay}s` }}
  >
    <span className="mr-2 shrink-0 flex items-center">
      <Icon />
    </span>
    {label}
  </div>
);

/* ─── Hero Section ─── */
const Hero = () => {
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  /* Lazy-load video when section is in view */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !videoLoaded) {
          video.src =
            'https://cdn.coverr.co/videos/coverr-typing-on-computer-keyboard-5765/1080p.mp4';
          video.load();
          setVideoLoaded(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [videoLoaded]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />

      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-navy-900/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-transparent to-navy-900" />
      
      {/* Aurora glow blobs */}
      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />
      <div className="aurora-blob aurora-blob-3" />

      {/* Tool bubbles */}
      {bubbles.map((b) => (
        <ToolBubble key={b.label} {...b} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="section-label justify-center mb-5">
            Digital Agency &amp; Software Studio
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.6rem] font-extrabold text-white leading-[1.12] tracking-tight mb-5">
            We Build Digital Products
            <br />
            <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">That Drive Growth</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
            From high-converting marketing campaigns to custom software —
            we help startups and businesses scale with technology that works.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold rounded-xl transition-all duration-300 text-[0.92rem]"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="https://wa.me/916384590211"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#25d366] hover:bg-[#22c55e] text-white font-semibold rounded-xl transition-colors duration-300 text-[0.92rem]"
            >
              <WhatsAppIcon />
              WhatsApp Us
            </a>
          </div>
        </motion.div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-500 font-medium uppercase tracking-wider"
        >
          <span>SEO Optimized</span>
          <span className="w-1 h-1 rounded-full bg-slate-700" />
          <span>Performance First</span>
          <span className="w-1 h-1 rounded-full bg-slate-700" />
          <span>Scalable Solutions</span>
          <span className="w-1 h-1 rounded-full bg-slate-700" />
          <span>24/7 Support</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
