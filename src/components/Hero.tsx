/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Star, ShoppingBasket } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-flex items-center gap-2 bg-bakery-dark text-white px-5 py-2 rounded-2xl mb-8 border-2 border-white shadow-[4px_4px_0px_#F43F5E]">
            <Star className="w-4 h-4 text-bakery-yellow fill-bakery-yellow" />
            <span className="text-[10px] uppercase tracking-widest font-black">High-Vibe Artisanal Bakes</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl mb-8 leading-[0.85] tracking-tighter text-bakery-dark">
            Taste the <br /> 
            <span className="text-white italic bg-bakery-pink px-4 -rotate-3 inline-block">Experience.</span>
          </h1>
          
          <p className="text-xl max-w-lg mb-12 text-stone-600 leading-relaxed font-bold italic">
            "Artisanal bakes that look like street art and taste like midnight dreams." Join our community of 50,000+ bakers.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#catalog" className="btn-retro scale-110 flex items-center gap-2">
              EXPLORE MENU <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="https://chat.whatsapp.com/your-invite-code" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-4 bg-white border-2 border-bakery-dark p-2 rounded-2xl shadow-[4px_4px_0_#4ADE80] hover:scale-105 transition-transform"
            >
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-bakery-dark bg-stone-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                  </div>
                ))}
              </div>
              <span className="text-[10px] font-black uppercase tracking-tighter">Baking community <br/> Join the Squad</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: 'spring' }}
          className="relative"
        >
          <div className="relative aspect-square w-full max-w-xl mx-auto">
             <div className="absolute inset-0 bg-bakery-yellow border-4 border-bakery-dark rounded-[4rem] rotate-6 scale-95" />
             
             <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80"
              alt="Signature Cake"
              className="relative w-full h-full object-cover rounded-[3.5rem] border-4 border-bakery-dark shadow-[12px_12px_0_#4C0519]"
              referrerPolicy="no-referrer"
            />
            
            <motion.div 
               animate={{ rotate: [0, 5, 0] }}
               transition={{ repeat: Infinity, duration: 4 }}
               className="absolute -bottom-6 -right-6 bg-bakery-mint border-4 border-bakery-dark p-6 rounded-[2rem] shadow-[8px_8px_0_#4C0519] flex flex-col items-start max-w-[180px]"
            >
              <span className="text-bakery-dark text-[10px] font-black uppercase tracking-widest mb-1">Weekly Best</span>
              <span className="text-bakery-dark font-black text-lg leading-tight uppercase tracking-tighter">Berry Velvet Royale</span>
            </motion.div>

            <div className="absolute top-10 -left-10 bg-white border-2 border-bakery-dark px-4 py-2 rounded-full font-black text-xs -rotate-12 shadow-[4px_4px_0_#F43F5E]">
              Only 5 slots left!
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
