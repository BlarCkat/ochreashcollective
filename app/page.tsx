'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function OchreAshLanding() {
  const paystackLink = "https://paystack.com/buy/mens-slim-fit-stylish-solid---colored-button---busine-cckjjc";

  return (
    <div className="bg-brand-beige min-h-screen text-brand-black selection:bg-brand-earth selection:text-white">
      
      {/* NAVIGATION */}
      <nav className="p-8 flex justify-between items-center fixed w-full z-20 mix-blend-difference">
        <div className="font-serif text-2xl tracking-tighter text-white">OA.</div>
        <a 
          href={paystackLink}
          className="text-[10px] uppercase tracking-[0.4em] text-white border-b border-white pb-1"
        >
          Acquire Piece
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-7xl md:text-[10rem] leading-none mb-4"
        >
          OchreAsh
        </motion.h1>
        <p className="uppercase tracking-[0.6em] text-xs text-brand-earth">
          Archive No. 001 • Ochre Coffee
        </p>
      </section>

      {/* PRODUCT SECTION */}
      <section className="py-24 px-6 grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
        <div className="aspect-[3/4] bg-brand-earth/10 flex items-center justify-center relative overflow-hidden">
          <Image 
            src={'/products/mens_slim_fit_solid_business_casual/00.jpg'} 
            alt='Heritage Gurkha Trouser in Ochre Coffee' 
            fill
            className="object-cover"
          />
        </div>
        
        <div className="flex flex-col justify-center">
          <h2 className="font-serif text-4xl mb-2 uppercase">Men&apos;s Slim Fit Stylish Solid Business Casual and Formal Trousers</h2>
          <p className="text-brand-earth text-sm tracking-widest mb-6 uppercase">Ochre Coffee Edition</p>
          
          <p className="text-2xl font-light mb-8">$80.00</p>
          
          <div className="space-y-6 mb-10">
            <p className="font-light leading-relaxed opacity-80">
              A masterclass in structure and drape. This slim-fit silhouette features the 
              iconic beltless waistband and signature button detailing. Engineered for 
              both business-casual and formal settings, it is the essential anchor 
              for the modern heritage wardrobe.
            </p>
            
            <ul className="text-[11px] uppercase tracking-[0.2em] space-y-2 opacity-70 border-t border-brand-earth/20 pt-6">
              <li>• Color: Ochre Coffee</li>
              <li>• Fit: Slim Architectural Cut</li>
              <li>• Sizing: 33 / 34 / 36 / 38 / 40 / 42</li>
              <li>• Detail: Double-Button Waist Closure</li>
            </ul>
          </div>

          <a 
            href={paystackLink}
            className="bg-brand-black text-white py-5 px-12 text-xs uppercase tracking-[0.3em] text-center hover:bg-brand-earth transition-all duration-500"
          >
            Acquire Piece
          </a>
          
          <p className="mt-4 text-[9px] uppercase tracking-widest opacity-40 text-center">
            Secure Transaction via Paystack • Worldwide Shipping
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-brand-earth/10 text-center">
        <p className="font-serif text-xl mb-2">OchreAsh Collective</p>
        <p className="text-[9px] uppercase tracking-[0.5em] opacity-40">Curated Heritage Apparel</p>
      </footer>
    </div>
  );
}