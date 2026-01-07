import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-10 bg-white relative overflow-hidden border-t-8 border-paint-mango">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        <div className="col-span-1 md:col-span-2">
            <h3 className="font-display text-4xl font-bold text-ink mb-4">Dubai</h3>
            <p className="text-pencil max-w-xs">
                A living, breathing canvas of dreams. Crafted with sand, sea, and pure imagination.
            </p>
        </div>

        <div>
            <h4 className="font-bold text-ink mb-4 uppercase tracking-wider text-sm">Palette</h4>
            <ul className="space-y-2 text-pencil">
                <li><a href="#" className="hover:text-paint-coral transition-colors">Heritage</a></li>
                <li><a href="#" className="hover:text-paint-teal transition-colors">Culture</a></li>
                <li><a href="#" className="hover:text-paint-sky transition-colors">Architecture</a></li>
            </ul>
        </div>

        <div>
            <h4 className="font-bold text-ink mb-4 uppercase tracking-wider text-sm">Connect</h4>
            <div className="flex gap-4">
                {['ig', 'tw', 'yt'].map(social => (
                    <a key={social} href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-paint-mango hover:text-white transition-all duration-300">
                        {social}
                    </a>
                ))}
            </div>
        </div>

      </div>

      <div className="mt-16 text-center text-sm text-gray-400">
        <p>&copy; 2024 The Dubai Project. Hand-coded with color.</p>
      </div>
      
      {/* Decorative Rainbow Line at Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-paint-coral via-paint-mango via-paint-lime to-paint-sky"></div>
    </footer>
  );
};

export default Footer;