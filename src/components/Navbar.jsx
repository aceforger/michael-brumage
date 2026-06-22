import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Books', href: '#books' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-cosmic-navy/95 backdrop-blur-xl shadow-2xl border-b border-electric-blue/20' : 'bg-transparent'}`}>
        <div className={`h-0.5 bg-gradient-to-r from-electric-blue via-solar-yellow to-rocket-orange transition-all duration-500 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo + Author Name */}
            <a href="#hero" className="flex items-center gap-3 group" onClick={() => setIsOpen(false)}>
              <img 
                src="/michael.png" 
                alt="Michael Brumage Logo" 
                className="w-8 h-8 md:w-10 md:h-10 object-contain transition-transform duration-300 group-hover:scale-110"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <span className="font-display text-xl md:text-2xl text-cloud-white">
                Michael <span className="text-solar-yellow">Brumage</span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-cloud-white/70 hover:text-solar-yellow transition-colors duration-300 text-sm font-semibold uppercase tracking-wider">
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="px-6 py-2.5 bg-rocket-orange text-white rounded-full hover:bg-solar-yellow hover:text-cosmic-navy transition-all duration-300 text-sm font-bold uppercase tracking-wider shadow-lg">
                Get in Touch
              </a>
            </div>

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-cloud-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden pb-6 space-y-2">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block px-4 py-3 text-cloud-white/70 hover:text-solar-yellow hover:bg-electric-blue/10 rounded-lg transition-all duration-300 text-sm font-semibold uppercase tracking-wider">
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="block px-4 py-3 bg-rocket-orange text-white rounded-full hover:bg-solar-yellow hover:text-cosmic-navy transition-all duration-300 text-sm font-bold uppercase tracking-wider text-center mt-3">
                Get in Touch
              </a>
            </div>
          )}
        </div>
      </nav>
      {isOpen && <div className="fixed inset-0 bg-cosmic-navy/50 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsOpen(false)}></div>}
    </>
  );
}