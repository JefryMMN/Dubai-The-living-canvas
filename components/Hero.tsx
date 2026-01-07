import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Animated Paint Mesh Background */}
      <div className="absolute inset-0 opacity-50 blur-[60px] md:blur-[100px] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-paint-mango rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-paint-coral rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 left-1/3 w-[600px] h-[600px] bg-paint-sky rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-paint-berry rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl w-full">
        {/* Arabic Text with Float */}
        <p className="font-arabic text-5xl md:text-7xl text-paint-teal/80 mb-6 animate-float-slow select-none">
          دبي
        </p>

        {/* Main Title with Scribble Effect */}
        <div className="relative inline-block mb-8">
            <h1 className="font-display text-7xl md:text-9xl font-bold leading-[0.9] text-ink mix-blend-overlay">
            Dubai
            </h1>
            <h1 className="absolute top-1 left-1 font-display text-7xl md:text-9xl font-bold leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-paint-coral via-paint-berry to-paint-lavender opacity-80 blur-[1px]">
            Dubai
            </h1>
        </div>

        <h2 className="font-display italic text-3xl md:text-5xl text-pencil mb-8 animate-float-delayed">
          The Canvas of <span className="text-paint-mango underline decoration-wavy decoration-2 underline-offset-8">Dreams</span>
        </h2>

        <p className="font-body text-xl md:text-2xl text-pencil/80 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          Where the desert meets the sea, painted in colors of ambition, innovation, and endless summer.
        </p>
        
        <a 
          href="#heritage" 
          className="inline-flex items-center justify-center px-10 py-4 text-white text-lg font-bold tracking-wide transition-transform hover:scale-105 active:scale-95 group relative"
        >
            {/* Organic Button Shape */}
            <div className="absolute inset-0 bg-paint-teal rounded-blob rotate-2 group-hover:rotate-1 transition-transform shadow-lg shadow-paint-teal/30"></div>
            <div className="absolute inset-0 bg-paint-sky rounded-blob -rotate-1 group-hover:-rotate-2 transition-transform opacity-70"></div>
            <span className="relative z-10 drop-shadow-md">Start the Journey</span>
        </a>
      </div>

      {/* Scroll Indicator - Hand Drawn Arrow */}
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-60 animate-bounce"
        style={{ transform: `translate(-50%, ${offset * 0.5}px)` }}
      >
        <svg width="40" height="60" viewBox="0 0 40 60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pencil">
            <path d="M20 5 L20 55 M10 45 L20 55 L30 45" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;