import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const PaletteItem = ({ color, title, desc, delay, position }: any) => {
    const { ref, isVisible } = useReveal(0.1, delay);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            ref={ref}
            className={`absolute rounded-full transition-all duration-1000 cursor-pointer flex items-center justify-center group
                ${isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}
            `}
            style={{ 
                ...position,
                backgroundColor: color,
                boxShadow: `0 20px 50px -10px ${color}66` // colored shadow
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className={`
                text-center p-6 text-white transition-all duration-300
                ${isHovered ? 'scale-110' : 'scale-100'}
            `}>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-1 leading-tight">{title}</h3>
                <p className={`text-xs md:text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0`}>
                    {desc}
                </p>
            </div>
            {/* Paint drip effect */}
            <div className="absolute bottom-[-10px] left-1/2 w-4 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100" style={{backgroundColor: color}}></div>
        </div>
    );
};

const Culture: React.FC = () => {
    const { ref: headerRef, isVisible: isHeaderVisible } = useReveal();

    return (
        <section id="culture" className="py-20 md:py-40 relative min-h-[800px] overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 relative z-10 h-full flex flex-col items-center">
                
                <header 
                    ref={headerRef}
                    className={`text-center mb-12 relative z-20 transition-all duration-700 ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    <h2 className="font-display text-5xl md:text-7xl font-bold text-ink">
                        City <span className="text-paint-berry">Palette</span>
                    </h2>
                    <p className="text-pencil mt-4 max-w-md mx-auto">
                        Dip your brush into the vibrant colors that make up the soul of the city.
                    </p>
                </header>

                {/* Abstract Layout for Desktop */}
                <div className="hidden md:block relative w-full h-[600px]">
                    <PaletteItem 
                        color="#FFBD4A" // Mango
                        title="Gold Souk"
                        desc="Shimmering alleys of ambition"
                        position={{ width: '280px', height: '280px', top: '5%', left: '15%' }}
                        delay={0}
                    />
                    <PaletteItem 
                        color="#FF6B6B" // Coral
                        title="Spices"
                        desc="Aromatic saffron & vibrant paprika"
                        position={{ width: '240px', height: '240px', top: '40%', left: '40%' }}
                        delay={200}
                    />
                    <PaletteItem 
                        color="#38BDF8" // Sky
                        title="The Creek"
                        desc="Where old ships meet new tides"
                        position={{ width: '320px', height: '320px', top: '10%', right: '10%' }}
                        delay={400}
                    />
                    <PaletteItem 
                        color="#A78BFA" // Lavender
                        title="Art District"
                        desc="Al Quoz & Design District creativity"
                        position={{ width: '200px', height: '200px', bottom: '10%', left: '25%' }}
                        delay={600}
                    />
                    <PaletteItem 
                        color="#2DD4BF" // Teal
                        title="Innovation"
                        desc="Museum of the Future"
                        position={{ width: '260px', height: '260px', bottom: '5%', right: '20%' }}
                        delay={800}
                    />
                </div>

                {/* Mobile Stack Layout */}
                <div className="md:hidden flex flex-col gap-6 w-full">
                    {[
                        { title: 'Gold Souk', color: '#FFBD4A', desc: 'Shimmering alleys' },
                        { title: 'Spices', color: '#FF6B6B', desc: 'Aromatic traditions' },
                        { title: 'The Creek', color: '#38BDF8', desc: 'Historic waters' },
                        { title: 'Art District', color: '#A78BFA', desc: 'Modern creativity' }
                    ].map((item, i) => (
                        <div key={i} className="w-full p-8 rounded-[30px] text-white text-center shadow-lg transform transition-transform hover:scale-105" style={{backgroundColor: item.color}}>
                            <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                            <p className="opacity-90">{item.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Culture;