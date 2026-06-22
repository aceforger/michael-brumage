import { siteConfig } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative bg-cosmic-navy py-16 px-6 border-t border-electric-blue/10 overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-electric-blue/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-rocket-orange/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-5xl mx-auto">
        <div className="mb-14 flex justify-center">
          <a href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07" target="_blank" rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-solar-yellow via-yellow-300 to-solar-yellow text-cosmic-navy text-xl md:text-2xl font-bold py-7 px-16 md:py-8 md:px-20 rounded-full shadow-2xl shadow-solar-yellow/20 transform transition-all duration-500 hover:scale-105 hover:shadow-solar-yellow/50 animate-pulseSoft overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></span>
            <span className="relative flex items-center gap-3">
              <svg className="w-7 h-7 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              Launch & Go-Live Portal
              <svg className="w-7 h-7 transition-all duration-500 group-hover:translate-x-2 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
          </a>
        </div>
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="h-px w-20 bg-gradient-to-r from-transparent to-white/20"></span>
          <span className="text-2xl">🚀</span>
          <span className="h-px w-20 bg-gradient-to-l from-transparent to-white/20"></span>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#hero" className="font-display text-xl text-white hover:text-solar-yellow transition-all duration-300">
            Michael <span className="text-solar-yellow">Brumage</span>
          </a>
          <div className="flex gap-6">
            {['Home', 'About', 'Books', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-solar-yellow transition-all duration-300 text-sm uppercase tracking-wider font-bold">{link}</a>
            ))}
          </div>
          <p className="text-white/20 text-sm font-bold">&copy; {currentYear} Michael Brumage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}