import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Heritage', href: '#heritage', color: 'hover:text-paint-coral' },
    { name: 'Colors', href: '#culture', color: 'hover:text-paint-teal' },
    { name: 'Vision', href: '#architecture', color: 'hover:text-paint-sky' },
    { name: 'Future', href: '#future', color: 'hover:text-paint-lavender' },
  ];

  return (
    <nav 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out
        ${isScrolled ? 'w-[90%] md:w-auto' : 'w-full md:w-auto'}
      `}
    >
      <div className={`
        relative px-8 py-4 flex items-center justify-between gap-12
        bg-white/90 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)]
        transition-all duration-300
        ${isScrolled 
          ? 'rounded-hand border-2 border-dashed border-pencil/20' 
          : 'rounded-none md:rounded-full border-b border-gray-100 md:border-transparent'}
      `}>
        {/* Logo Area */}
        <span className="font-display text-2xl font-bold bg-gradient-to-r from-paint-coral via-paint-mango to-paint-berry bg-clip-text text-transparent relative group cursor-default">
          Dubai
          <span className="absolute -bottom-2 left-0 w-full h-1 bg-paint-mango/50 rounded-full scale-0 group-hover:scale-100 transition-transform origin-left"></span>
        </span>
        
        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href}
                className={`text-sm font-semibold text-pencil transition-colors duration-300 ${link.color} relative group`}
              >
                {link.name}
                {/* Scribble underline */}
                <svg className="absolute -bottom-2 left-0 w-full h-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" className="animate-pulse"/>
                </svg>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon (Placeholder for simplicity) */}
        <div className="md:hidden w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer">
          <div className="w-full h-0.5 bg-ink rounded-full"></div>
          <div className="w-full h-0.5 bg-ink rounded-full"></div>
          <div className="w-2/3 h-0.5 bg-ink rounded-full self-end"></div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;