/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Star, ShoppingBasket, Heart } from 'lucide-react';
import { CAKES } from '../constants';
import { motion } from 'motion/react';
import { OrderModal } from './OrderModal';
import { Cake } from '../types';
import { useStore } from '../context/StoreContext';

import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';

export const ProductGrid: React.FC = () => {
  const { addToCart, addToWishlist, wishlist, addToRecentlyViewed } = useStore();
  const [selectedCake, setSelectedCake] = useState<Cake | null>(null);
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const isInWishlist = (cakeId: string) => wishlist.some(item => item.id === cakeId);

  const filteredCakes = filter === 'All' ? CAKES : CAKES.filter(c => c.category === filter);
  const displayCakes = filteredCakes.slice(0, 8);

  const getAverageRating = (reviews?: any[]) => {
    if (!reviews || reviews.length === 0) return 5;
    const total = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    return total / reviews.length;
  };

  return (
    <section id="catalog" className="py-24 max-w-7xl mx-auto px-6">
      {/* Promo Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-bakery-mint border-4 border-bakery-dark rounded-[2.5rem] p-8 mb-20 flex flex-col md:flex-row items-center justify-between shadow-[8px_8px_0_#4C0519] overflow-hidden relative"
      >
        <div className="relative z-10">
          <h3 className="text-3xl md:text-4xl mb-2">Sundays are for <span className="text-white italic">Combos!</span></h3>
          <p className="text-bakery-dark font-black italic">Buy any 2 Celebration Cakes & get a Cupcake Box FREE.</p>
        </div>
        <button 
          onClick={() => {
            alert('Sunday Combo Activated! Add any 2 Celebration Cakes to your cart and a Cupcake Box will be added automatically at checkout.');
            setFilter('Celebration');
            const el = document.getElementById('catalog-grid');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="btn-retro-yellow mt-6 md:mt-0 relative z-10 px-10"
        >
          CLAIM COMBO
        </button>
        <ShoppingBasket className="absolute right-[-20px] top-[-20px] w-48 h-48 opacity-10 rotate-12" />
      </motion.div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <h2 className="text-6xl md:text-8xl text-bakery-dark leading-none">The <span className="text-bakery-pink italic">Gallery.</span></h2>
          <p className="text-stone-500 font-bold italic mt-4">Fresh batches every morning. Only 5 slots left today!</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {['All', 'Celebration', 'Daily'].map(f => (
            <button 
              key={f} 
              onClick={() => setFilter(f)}
              className={`btn-retro-yellow text-[10px] py-2 px-6 ${filter === f ? 'scale-110 !bg-bakery-pink !text-white' : 'opacity-70 hover:opacity-100'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div id="catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {displayCakes.map((cake, idx) => (
          <motion.div
            key={cake.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="retro-card flex flex-col group"
          >
            <div className="relative aspect-square overflow-hidden bg-stone-50 border-b-2 border-bakery-dark">
              <img
                src={cake.image}
                alt={cake.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-bakery-yellow text-bakery-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase border-2 border-bakery-dark shadow-[2px_2px_0_#4C0519]">
                  ₹{cake.price}
                </span>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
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
                  <div className="bg-bakery-pink text-white px-3 py-1 rounded-full text-[8px] font-black uppercase border-2 border-bakery-dark shadow-[2px_2px_0_#4C0519] animate-pulse h-10 flex items-center">
                    {cake.tag}
                  </div>
                )}
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3 h-3 ${i < Math.floor(getAverageRating(cake.reviews)) ? 'text-bakery-yellow fill-bakery-yellow' : 'text-stone-200'}`} />
                ))}
              </div>
              <h3 className="text-2xl mb-2 text-bakery-dark leading-tight group-hover:text-bakery-pink transition-colors uppercase tracking-tighter">{cake.name}</h3>
              <p className="text-stone-500 text-xs mb-8 leading-relaxed line-clamp-2 font-bold italic">
                "{cake.description}"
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
                <Plus className="w-4 h-4" />
                ADD TO BOX
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <Link 
          to="/catalog"
          className="btn-retro py-6 px-12 text-lg inline-flex items-center gap-4 group"
        >
          EXPLORE MORE CAKES
          <ShoppingBasket className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </Link>
      </div>

      <OrderModal cake={selectedCake} onClose={() => setSelectedCake(null)} />
    </section>
  );
};
