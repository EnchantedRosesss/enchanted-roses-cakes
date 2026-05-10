import React, { useState } from 'react';
import { CAKES } from '../constants';
import { Cake } from '../types';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Plus, Heart, ShoppingBasket, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { OrderModal } from '../components/OrderModal';

export default function Catalog() {
  const { addToCart, addToWishlist, wishlist, addToRecentlyViewed } = useStore();
  const [selectedCake, setSelectedCake] = useState<Cake | null>(null);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const categories = ['All', 'Celebration', 'Daily', 'Theme', 'Photo', 'Custom'];
  
  const isInWishlist = (cakeId: string) => wishlist.some(item => item.id === cakeId);

  const filteredCakes = CAKES.filter(cake => {
    const matchesCategory = filter === 'All' || cake.category === filter;
    const matchesSearch = cake.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          cake.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === highlight.toLowerCase() ? (
            <mark key={i} className="bg-bakery-yellow/50 rounded px-0.5 text-bakery-dark font-black decoration-bakery-pink decoration-2 underline">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="text-6xl font-black uppercase tracking-tighter mb-4">
              Full <span className="text-bakery-pink">Catalog</span>
            </h1>
            <p className="text-stone-500 font-bold italic max-w-xl text-lg">
              Explore our complete collection of artisanal creations, from daily treats to magical theme cakes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative group flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-300 group-focus-within:text-bakery-pink transition-colors" />
              <input 
                type="text" 
                placeholder="Search for flavors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-bakery-dark bg-white font-bold placeholder:text-stone-300 focus:outline-none focus:ring-4 focus:ring-bakery-pink/20 transition-all"
              />
            </div>
            <div className="relative flex-1 sm:w-48">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-300" />
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-bakery-dark bg-white font-bold appearance-none focus:outline-none transition-all cursor-pointer"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredCakes.map((cake, idx) => (
              <motion.div
                key={cake.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bg-white border-4 border-bakery-dark rounded-[3rem] overflow-hidden flex flex-col group hover:shadow-[12px_12px_0_#4C0519] transition-all"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img 
                    src={cake.image} 
                    alt={cake.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToWishlist(cake);
                      }}
                      className={`w-10 h-10 rounded-full border-2 border-bakery-dark flex items-center justify-center transition-all shadow-[2px_2px_0_#4C0519] active:translate-y-1 active:shadow-none ${isInWishlist(cake.id) ? 'bg-bakery-pink text-white' : 'bg-white text-bakery-dark hover:text-bakery-pink'}`}
                    >
                      <Heart className={`w-5 h-5 ${isInWishlist(cake.id) ? 'fill-white' : ''}`} />
                    </button>
                    {cake.tag && (
                      <div className="bg-bakery-yellow text-bakery-dark px-3 py-1 rounded-full text-[8px] font-black uppercase border-2 border-bakery-dark shadow-[2px_2px_0_#4C0519]">
                        {cake.tag}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-black leading-none uppercase tracking-tighter w-2/3">
                      {highlightText(cake.name, searchTerm)}
                    </h3>
                    <span className="text-xl font-black text-bakery-pink italic">₹{cake.price}</span>
                  </div>
                  <p className="text-stone-400 font-bold italic text-xs mb-6 line-clamp-3">
                    "{highlightText(cake.description, searchTerm)}"
                  </p>
                  <button 
                    onClick={() => {
                      addToCart(cake);
                      addToRecentlyViewed(cake);
                      confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.8 },
                        colors: ['#F9A8D4', '#FDE68A', '#6EE7B7']
                      });
                    }}
                    className="mt-auto btn-retro py-3 text-xs w-full flex items-center justify-center gap-2"
                  >
                    <ShoppingBasket className="w-4 h-4" />
                    ADD TO BOX
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCakes.length === 0 && (
          <div className="text-center py-20 bg-stone-50 rounded-[3rem] border-4 border-dashed border-stone-200">
             <Search className="w-16 h-16 text-stone-200 mx-auto mb-4" />
             <h3 className="text-2xl font-black text-stone-400 uppercase">No cakes found</h3>
             <p className="text-stone-400 font-bold italic">Try searching for something else!</p>
          </div>
        )}
      </div>

      <OrderModal 
        cake={selectedCake} 
        onClose={() => setSelectedCake(null)} 
      />
    </div>
  );
}
