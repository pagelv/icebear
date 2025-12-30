import React, { useEffect } from 'react';
import { MOCK_ROOMS } from './constants';
import { RoomCard } from './components/RoomCard';
import { BookingBar } from './components/BookingBar';
import { Concierge } from './components/Concierge';
import { Button } from './components/Button';

// Tropical/Vintage themed images
// Using relative paths to ensure images load correctly in the sandbox environment
const HERO_IMAGE = "./ice-bear-arch.jpg";
const STORY_IMAGE = "./image.jpg";

export default function App() {

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-vintage-paper min-h-screen text-dark-wood font-sans selection:bg-vibrant-green selection:text-white">
      
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full z-30 p-6 flex justify-between items-center text-white mix-blend-difference">
        <div className="font-serif text-2xl tracking-widest font-bold">ICE BEAR</div>
        <div className="hidden md:flex gap-8 font-serif text-sm tracking-widest uppercase">
          <a href="#story" className="hover:text-vibrant-green transition-colors">Story</a>
          <a href="#collection" className="hover:text-vibrant-green transition-colors">The Collection</a>
          <a href="#rooms" className="hover:text-vibrant-green transition-colors">Rooms</a>
          <a href="#contact" className="hover:text-vibrant-green transition-colors">Visit</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[80vh] md:h-[85vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat animate-on-scroll transition-transform duration-[20s] hover:scale-110"
          style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
        >
          {/* Darker overlay for readability of white text */}
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Subtle teal tint to maintain brand consistency without overpowering the image */}
          <div className="absolute inset-0 bg-tropical-teal/20 mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl pt-20">
          <h2 className="font-serif italic text-lg md:text-xl mb-6 text-sand">Negombo • Sri Lanka • Est. 1974</h2>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight drop-shadow-2xl">
            Where Time <br /> Stands Still
          </h1>
          <p className="font-sans text-lg md:text-xl mb-10 max-w-2xl mx-auto text-white/95 font-light tracking-wide drop-shadow-md">
            A living time capsule by the sea. Authentic vintage soul, Swiss heritage, and the gentle rhythm of the Indian Ocean.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
             <Button variant="primary" className="px-8 py-4 text-lg bg-terracotta border-terracotta hover:text-terracotta">Start Your Journey</Button>
          </div>
        </div>
      </header>

      {/* Sticky Booking Bar */}
      <BookingBar />

      {/* The Story / About */}
      <section id="story" className="py-24 px-4 container mx-auto bg-vintage-paper">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 order-2 md:order-1">
             <div className="relative p-6 border-2 border-dark-wood/10 inline-block bg-white shadow-xl rotate-1">
                <img src={STORY_IMAGE} alt="The Ice Bear Gate" className="w-full max-w-md sepia-warm" />
                <div className="absolute -bottom-6 -left-6 bg-tropical-teal p-6 text-white shadow-lg hidden md:block -rotate-2">
                  <p className="font-serif text-2xl italic">"Preservation over</p>
                  <p className="font-serif text-2xl italic">Renovation"</p>
                </div>
             </div>
          </div>
          <div className="flex-1 max-w-xl animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-200 order-1 md:order-2">
            <h4 className="text-terracotta font-serif text-xl italic mb-4">50 Years of Stories</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-tropical-teal mb-8 leading-tight">A Curator's Dream</h2>
            <p className="text-dark-wood/80 mb-6 leading-relaxed text-lg">
              The Ice Bear Hotel isn't just a place to stay; it's a collection of memories. Founded by a Swiss adventurer in the 1970s, we have resisted the urge to modernize into anonymity.
            </p>
            <p className="text-dark-wood/80 mb-8 leading-relaxed">
              Every chair has a history, every painting a provenance. We offer an experience that is rare in today's world: authenticity. Unpolished, soulful, and deeply personal.
            </p>
            <div className="flex items-center gap-4">
               <div className="h-px w-12 bg-terracotta"></div>
               <span className="font-serif italic text-dark-wood">The Management</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Collection Grid */}
      <section id="collection" className="py-24 bg-sand/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
             <h2 className="text-4xl font-serif text-dark-wood mb-4">The Collection</h2>
             <p className="text-dark-wood/80 max-w-xl mx-auto italic">A living museum of bric-a-brac, antiques, and curiosities collected over half a century.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-96 md:h-[600px]">
            <div className="col-span-2 row-span-2 relative overflow-hidden group">
               <img src="./image1.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="The Estate" />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                 <span className="text-white font-serif text-xl italic">The Estate</span>
               </div>
            </div>
            <div className="relative overflow-hidden group">
               <img src="./image2.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Window Shutters" />
            </div>
            <div className="relative overflow-hidden group">
               <img src="./image3.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Garden Lounge" />
            </div>
            <div className="col-span-2 row-span-1 relative overflow-hidden group">
               <img src="./image4.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Garden Path" />
               <div className="absolute bottom-4 left-4 text-white font-serif text-lg">The Tropical Garden</div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Showcase */}
      <section id="rooms" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-tropical-teal mb-4">Sanctuaries</h2>
              <p className="text-stone-500 max-w-md">No two rooms are alike. Each is a chapter in our history, furnished with original pieces.</p>
            </div>
            <Button variant="outline" className="mt-6 md:mt-0">View All Categories</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_ROOMS.map((room, idx) => (
              <div key={room.id} className={`animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000`} style={{transitionDelay: `${idx * 150}ms`}}>
                <RoomCard room={room} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere / Features */}
      <section className="py-24 bg-tropical-teal text-white border-t-8 border-terracotta">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="p-8 border border-white/20 hover:bg-white/5 transition-colors duration-300">
                <div className="font-serif text-3xl mb-4 text-terracotta">The Beach</div>
                <p className="text-white/80 font-light leading-relaxed">Direct access to the golden sands of Negombo. Watch the catamaran sails against the sunset.</p>
              </div>
              <div className="p-8 border border-white/20 hover:bg-white/5 transition-colors duration-300">
                <div className="font-serif text-3xl mb-4 text-terracotta">The Garden</div>
                <p className="text-white/80 font-light leading-relaxed">A lush, green oasis shielding you from the world. Frangipani, coconut palms, and quiet corners.</p>
              </div>
              <div className="p-8 border border-white/20 hover:bg-white/5 transition-colors duration-300">
                <div className="font-serif text-3xl mb-4 text-terracotta">The Cuisine</div>
                <p className="text-white/80 font-light leading-relaxed">Fresh seafood from the market next door, prepared with Swiss precision and Sri Lankan soul.</p>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-wood text-sand py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
          <div className="col-span-1 md:col-span-2">
            <h5 className="text-white font-serif text-2xl mb-6">The Ice Bear Hotel</h5>
            <p className="mb-6 max-w-md text-white/60 leading-relaxed">
              We are not a luxury hotel. We are a feeling. A memory of how travel used to be. Come for the history, stay for the soul.
            </p>
            <p className="opacity-40">© 2024 Ice Bear Hotel Group</p>
          </div>
          <div>
             <h6 className="text-terracotta uppercase tracking-widest mb-6 font-bold">Find Us</h6>
             <p>123 Lewis Place</p>
             <p>Negombo, Sri Lanka</p>
             <p className="mt-4 text-white hover:text-terracotta cursor-pointer">+94 31 222 1234</p>
             <p className="text-white hover:text-terracotta cursor-pointer">welcome@icebearhotel.com</p>
          </div>
          <div>
            <h6 className="text-terracotta uppercase tracking-widest mb-6 font-bold">Explore</h6>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">The Garden</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our History</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Negombo Guide</a></li>
            </ul>
          </div>
        </div>
      </footer>

      {/* AI Concierge Component */}
      <Concierge />
    </div>
  );
}