import React from 'react';
import logo from '../assets/logo.jpg';

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Products', href: '#products' },
  { name: 'Contact', href: '#contact' },
];

const Footer = () => (
  <footer className="py-12 bg-navy-950 border-t border-white/[0.04]">
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo + tagline */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <a href="#home" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Nextup Network"
              className="w-8 h-8 object-contain rounded-md"
              width="32"
              height="32"
            />
            <span className="text-base font-bold text-white tracking-tight">
              NEXTUP<span className="text-sky-400 ml-0.5">NETWORK</span>
            </span>
          </a>
          <p className="text-xs text-slate-500 max-w-xs text-center md:text-left">
            Digital Marketing, Web Development & Software Solutions for ambitious businesses.
          </p>
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 pt-6 border-t border-white/[0.04] text-center">
        <p className="text-xs text-slate-600">
          © {new Date().getFullYear()} Nextup Network. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
