import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Timer, ArrowRight, Percent } from 'lucide-react';
import { CAKES } from '../constants';

export const DailySweetFix: React.FC = () => {
  // Specifically picking the new items for recommendation
  const dailyItems = useMemo(() => {
    const coffee = CAKES.find(c => c.id === '7');
    const strawberry = CAKES.find(c => c.id === '8');
    return [coffee, strawberry].filter(Boolean) as typeof CAKES;
  }, []);

  return (
    <section id="daily-fix" className="py-24 bg-white border-t-8 border-bakery-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-bakery-yellow" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/3">
            <div className="inline-flex items-center gap-2 bg-bakery-mint text-bakery-dark px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border-2 border-bakery-dark shadow-[3px_3px_0_#FDE68A]">
              <Sparkles className="w-3.5 h-3.5" />
              Baker's Choice
            </div>
            <h2 className="text-5xl md:text-7xl text-bakery-dark mb-8 leading-tight">
              Daily <span className="text-bakery-pink italic">Sweet Fix.</span>
            </h2>
            <p className="text-xl text-stone-500 font-bold italic mb-10 leading-relaxed">
              "Every morning, our lead baker handpicks two masterpiece creations that define our mood for the day. Perfect for your spontaneous cravings."
            </p>
            <div className="flex items-center gap-4 text-bakery-dark font-black text-xs uppercase tracking-widest">
              <span className="w-12 h-0.5 bg-bakery-dark" />
              Curated for today
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {dailyItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="bg-bakery-cream border-4 border-bakery-dark rounded-[3.5rem] overflow-hidden group shadow-[10px_10px_0_#4ADE80]"
              >
                <div className="aspect-[4/3] relative overflow-hidden border-b-4 border-bakery-dark">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-6 left-6 bg-bakery-pink text-white border-2 border-bakery-dark px-4 py-2 rounded-2xl font-black text-[10px] uppercase tracking-tighter shadow-[3px_3px_0_#4C0519]">
                    REC OF THE DAY
                  </div>
                </div>
                <div className="p-10">
                  <h3 className="text-3xl mb-2 group-hover:text-bakery-pink transition-colors">{item.name}</h3>
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-2xl font-black text-bakery-dark">₹{item.price}</span>
                  </div>
                  <button 
                    onClick={() => {
                        window.location.href = `/#catalog`;
                    }}
                    className="btn-retro w-full flex items-center justify-center gap-2"
                  >
                    ORDER NOW <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
