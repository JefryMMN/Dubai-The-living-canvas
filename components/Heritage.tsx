import React from 'react';
import { useReveal } from '../hooks/useReveal';

const Tape = ({ className = "" }: { className?: string }) => (
    <div className={`absolute w-32 h-8 bg-white/40 backdrop-blur-sm shadow-sm rotate-[-15deg] -top-3 left-10 z-20 ${className}`} style={{
        clipPath: 'polygon(5% 0%, 95% 0%, 100% 5%, 98% 50%, 100% 95%, 95% 100%, 5% 100%, 0% 95%, 2% 50%, 0% 5%)'
    }} />
);

interface JournalCardProps {
  emoji: string;
  title: string;
  desc: string;
  color: string;
  rotate: string;
  delay?: number;
}

const JournalCard: React.FC<JournalCardProps> = ({ emoji, title, desc, color, rotate, delay = 0 }) => {
  const { ref, isVisible } = useReveal(0.1, delay);

  return (
    <article 
      ref={ref}
      className={`relative p-8 bg-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-700
        ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}
        hover:scale-105 hover:shadow-xl hover:z-10
      `}
      style={{ transform: isVisible ? `rotate(${rotate})` : 'rotate(0)' }}
    >
      <Tape className="opacity-70" />
      <div className={`w-16 h-16 mb-6 rounded-full flex items-center justify-center text-3xl ${color} bg-opacity-20`}>
        <div className={`w-full h-full rounded-full ${color} opacity-20 absolute`}></div>
        <span className="relative z-10">{emoji}</span>
      </div>
      
      <h3 className="font-display text-2xl font-bold text-ink mb-3">{title}</h3>
      <p className="font-body text-pencil leading-relaxed text-sm md:text-base border-l-4 border-gray-100 pl-4">{desc}</p>
      
      {/* Hand-drawn corner doodle */}
      <div className="absolute bottom-4 right-4 opacity-10">
        <svg width="40" height="40" viewBox="0 0 100 100">
            <path d="M10,90 Q50,10 90,90" fill="none" stroke="currentColor" strokeWidth="5" />
        </svg>
      </div>
    </article>
  );
};

const Heritage: React.FC = () => {
  const { ref: headerRef, isVisible: isHeaderVisible } = useReveal();

  return (
    <section id="heritage" className="py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        <header 
          ref={headerRef}
          className={`text-center mb-20 transition-all duration-700 ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="font-body text-paint-mango font-bold tracking-widest uppercase text-sm mb-4 block">Our Origins</span>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-ink mb-6">
            Pages from <br/>
            <span className="relative inline-block mt-2">
                <span className="relative z-10 text-white px-2">History</span>
                <span className="absolute inset-0 bg-paint-coral transform -rotate-2 skew-x-12 rounded-sm shadow-lg"></span>
            </span>
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 px-4">
          <JournalCard 
            emoji="🌊"
            title="Pearl Diving"
            desc="Before the skyscrapers touched the clouds, we dove into the depths. The sea was our first muse, teaching us patience and courage."
            color="bg-paint-sky"
            rotate="-3deg"
            delay={0}
          />
          <JournalCard 
            emoji="🏜️"
            title="Desert Soul"
            desc="The golden dunes are not empty; they are full of stories. Bedouin hospitality turned the harsh desert into a welcoming home."
            color="bg-paint-mango"
            rotate="2deg"
            delay={200}
          />
          <JournalCard 
            emoji="🧭"
            title="The Crossroads"
            desc="A meeting point of East and West. Spices, silks, and ideas have always flowed through our creek like a vibrant river."
            color="bg-paint-teal"
            rotate="-1deg"
            delay={400}
          />
        </div>

      </div>
    </section>
  );
};

export default Heritage;