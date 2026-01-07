import React from 'react';
import { useReveal } from '../hooks/useReveal';

const Architecture: React.FC = () => {
    const { ref: containerRef, isVisible } = useReveal(0.2);

    return (
        <section id="architecture" className="py-32 px-6 bg-white/50 relative overflow-hidden">
            {/* Background Scribbles */}
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none bg-scribble"></div>

            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
                
                {/* Image Side with Paint Mask */}
                <div ref={containerRef} className={`flex-1 relative transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    <div className="relative z-10">
                        {/* Using a clip-path to simulate a rough paint stroke shape */}
                        <div className="w-full aspect-[4/5] object-cover bg-gray-200 shadow-2xl relative overflow-hidden" 
                             style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}>
                            <img 
                                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80" 
                                alt="Burj Khalifa" 
                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-[2s]"
                            />
                        </div>
                        
                        {/* Sticker Element */}
                        <div className="absolute -bottom-6 -right-6 bg-paint-lime text-ink p-6 rounded-blob rotate-12 shadow-lg animate-float-slow">
                            <span className="font-display text-5xl font-black block">828m</span>
                            <span className="font-body font-bold text-xs uppercase tracking-wider">Touch the Sky</span>
                        </div>
                    </div>
                    
                    {/* Decorative paint blob behind */}
                    <div className="absolute top-10 -left-10 w-full h-full bg-paint-lavender/30 rounded-blob -z-10 blur-xl transform -rotate-6"></div>
                </div>

                {/* Text Side */}
                <div className="flex-1 space-y-8">
                    <h2 className="font-display text-5xl md:text-7xl font-bold leading-none text-ink">
                        Sketching the <br/>
                        <span className="text-paint-sky decoration-wavy underline decoration-4 underline-offset-4">Impossible</span>
                    </h2>
                    
                    <p className="font-body text-lg text-pencil leading-relaxed border-l-4 border-paint-mango pl-6">
                        Dubai doesn't just build; it sculpts the skyline. Like an artist who refuses to be bound by the edge of the canvas, the city pushes upwards, defying gravity and expectation.
                    </p>

                    <div className="grid grid-cols-2 gap-6 pt-4">
                        <div className="p-6 bg-white rounded-2xl shadow-sm border-2 border-dashed border-gray-200 hover:border-paint-coral transition-colors group">
                            <div className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300 origin-left">🏗️</div>
                            <h4 className="font-bold text-ink">Visionary</h4>
                            <p className="text-sm text-gray-500">Dreams made concrete</p>
                        </div>
                        <div className="p-6 bg-white rounded-2xl shadow-sm border-2 border-dashed border-gray-200 hover:border-paint-teal transition-colors group">
                            <div className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300 origin-left">🌿</div>
                            <h4 className="font-bold text-ink">Sustainable</h4>
                            <p className="text-sm text-gray-500">Green tomorrow</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Architecture;