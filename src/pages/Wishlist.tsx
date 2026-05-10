import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBasket, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';

export default function Wishlist() {
  const { wishlist, recentlyViewed, removeFromWishlist, addToCart } = useStore();

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h1 className="text-6xl md:text-8xl text-bakery-dark leading-tight">
            Your <span className="text-white italic bg-bakery-yellow px-6 -rotate-2 inline-block">Loves</span>
          </h1>
          <p className="text-stone-500 font-bold italic lg:max-w-sm">
            "A collection of your most-craved treats. Save them here, buy them when the heart desires."
          </p>
        </div>

        <AnimatePresence mode="popLayout">
          {wishlist.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border-4 border-bakery-dark p-24 rounded-[4rem] text-center shadow-[15px_15px_0_rgba(0,0,0,0.05)]"
            >
              <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-dashed border-stone-200">
                <Heart className="w-12 h-12 text-stone-200" />
              </div>
              <h3 className="text-3xl font-black text-stone-300 mb-8 uppercase tracking-widest">Nothing Loved Yet</h3>
              <Link to="/#catalog" className="btn-retro">
                EXPLORE MENU
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {wishlist.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white border-4 border-bakery-dark rounded-[3rem] overflow-hidden group shadow-[8px_8px_0_rgba(0,0,0,0.05)] hover:translate-y-[-10px] transition-all duration-300"
                >
                  <div className="aspect-square relative overflow-hidden border-b-4 border-bakery-dark">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <button 
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-6 right-6 w-12 h-12 bg-white border-2 border-bakery-dark rounded-full flex items-center justify-center text-bakery-pink hover:bg-bakery-pink hover:text-white transition-all shadow-[4px_4px_0_#4C0519]"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-black uppercase tracking-tighter mb-1">{item.name}</h3>
                        <p className="text-stone-400 font-bold italic text-sm">{item.category}</p>
                      </div>
                      <div className="text-2xl font-black text-bakery-dark">₹{item.price}</div>
                    </div>

                    <button 
                      onClick={() => {
                        addToCart(item);
                        confetti({
                          particleCount: 100,
                          spread: 70,
                          origin: { y: 0.8 },
                          colors: ['#F9A8D4', '#FDE68A', '#6EE7B7']
                        });
                      }}
                      className="w-full btn-retro flex items-center justify-center gap-3 py-4"
                    >
                      <ShoppingBasket className="w-5 h-5" />
                      ADD TO BOX
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {wishlist.length > 0 && (
          <div className="mt-24 p-12 bg-bakery-dark rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-12 border-4 border-bakery-pink shadow-[15px_15px_0_#F43F5E]">
            <div className="flex items-center gap-8">
               <div className="w-20 h-20 bg-bakery-pink rounded-[2rem] flex items-center justify-center border-4 border-white shadow-[6px_6px_0_white]">
                  <Sparkles className="w-10 h-10 text-white" />
               </div>
               <div>
                  <h4 className="text-3xl font-black tracking-tighter uppercase mb-2">Ready to treat yourself?</h4>
                  <p className="text-stone-400 font-bold italic">Your cart is waiting for these masterpieces.</p>
               </div>
            </div>
            <Link to="/cart" className="btn-retro scale-125 whitespace-nowrap">
               GO TO CART <ArrowRight className="w-5 h-5 inline ml-2" />
            </Link>
          </div>
        )}

        {recentlyViewed.length > 0 && (
          <div className="mt-32">
            <h3 className="text-3xl font-black mb-12 flex items-center gap-4">
              <Sparkles className="text-bakery-yellow" />
              Recently Viewed
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {recentlyViewed.map((item) => (
                <Link 
                  to="/#catalog" 
                  key={item.id}
                  className="bg-white border-2 border-bakery-dark rounded-3xl p-4 flex items-center gap-4 hover:shadow-[4px_4px_0_#4C0519] transition-all"
                >
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover border-2 border-bakery-dark" />
                  <div>
                    <h5 className="font-black text-xs uppercase truncate w-32">{item.name}</h5>
                    <p className="text-[10px] font-bold text-bakery-pink italic">₹{item.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
