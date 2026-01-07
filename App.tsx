import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Heritage from './components/Heritage';
import Culture from './components/Culture';
import Architecture from './components/Architecture';
import Future from './components/Future';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Texture Grain Overlay - Kept as requested */}
      <div 
        className="fixed inset-0 pointer-events-none z-[10000] opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Background Painted Blobs - Global Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-paint-lavender/20 rounded-full blur-[80px] animate-blob mix-blend-multiply" />
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-paint-mango/20 rounded-full blur-[80px] animate-blob animation-delay-2000 mix-blend-multiply" />
        <div className="absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] bg-paint-sky/20 rounded-full blur-[80px] animate-blob animation-delay-4000 mix-blend-multiply" />
      </div>

      <Navigation />
      
      <main className="relative z-10">
        <Hero />
        <Heritage />
        <Culture />
        <Architecture />
        <Future />
      </main>

      <Footer />
    </div>
  );
};

export default App;