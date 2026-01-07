import React from 'react';
import { useReveal } from '../hooks/useReveal';

const Future: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="future" className="py-40 px-6 relative overflow-hidden bg-gray-50">
      
      {/* Morphing Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-paint-mango via-paint-coral to-paint-berry opacity-10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-paint-sky opacity-20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div 
        ref={ref}
        className={`max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="inline-block p-4 mb-8 bg-white rounded-full shadow-sm rotate-3 border border-gray-100">
            <span className="font-arabic text-4xl text-paint-teal">المستقبل</span>
        </div>
        
        <h2 className="font-display text-6xl md:text-8xl font-black text-ink mb-10 leading-tight">
          Painting <br/>
          <span className="bg-gradient-to-r from-paint-teal to-paint-lime bg-clip-text text-transparent">Tomorrow</span>
        </h2>
        
        <p className="font-body text-xl md:text-2xl text-pencil font-light mb-12 max-w-2xl mx-auto">
          The masterpiece isn't finished. Every day adds a new stroke of genius, a new splash of color to the canvas of possibility.
        </p>
        
        <button className="group relative px-8 py-4 bg-ink text-white font-bold rounded-full overflow-hidden shadow-xl transition-transform hover:scale-105 active:scale-95">
            <span className="relative z-10 group-hover:text-ink transition-colors duration-300">Be Part of the Art</span>
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
        </button>
      </div>
    </section>
  );
};

export default Future;