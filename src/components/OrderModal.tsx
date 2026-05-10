/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Truck, Calendar, MapPin, Calculator, Info } from 'lucide-react';
import { Cake } from '../types';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

interface OrderModalProps {
  cake: Cake | null;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ cake, onClose }) => {
  const [occasion, setOccasion] = useState('');
  const [distance, setDistance] = useState(0);
  const [deliveryFee, setDeliveryFee] = useState(50);
  const navigate = useNavigate();

  const occasions = ['Birthday', 'Anniversary', 'Wedding', 'Just Because', 'Corporate', 'Festival'];

  useEffect(() => {
    let fee = 50; // Base fee
    if (distance > 2) {
      const extraKm = distance - 2;
      if (extraKm <= 5) fee += extraKm * 20;
      else if (extraKm <= 10) fee += extraKm * 30;
      else fee += extraKm * 50;
    }
    setDeliveryFee(fee);
  }, [distance]);

  if (!cake) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-bakery-dark/90 backdrop-blur-md"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          className="relative w-full max-w-2xl bg-white rounded-[4rem] border-4 border-bakery-dark shadow-[15px_15px_0_#F43F5E] overflow-hidden flex flex-col md:flex-row"
        >
          <div className="md:w-5/12 bg-bakery-pink p-10 text-white flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-3xl overflow-hidden border-4 border-white shadow-lg mb-6">
                <img src={cake.image} alt={cake.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-3xl font-black uppercase leading-tight mb-4">{cake.name}</h3>
              <p className="text-sm font-bold opacity-80 italic mb-8">Personalize your sweet moment.</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase opacity-60">Base Price</span>
                  <span className="font-black">₹{cake.price}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase opacity-60">Delivery Fee</span>
                  <span className="font-black">₹{deliveryFee}</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
                  <span className="font-black uppercase tracking-widest text-xs">Total</span>
                  <span className="text-2xl font-black text-bakery-yellow">₹{cake.price + deliveryFee}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 p-10 space-y-8 overflow-y-auto max-h-[80vh]">
            <div className="flex justify-between items-center">
              <span className="text-bakery-accent font-black uppercase tracking-widest text-xs">Order Details</span>
              <button 
                onClick={onClose}
                className="p-2 bg-stone-100 rounded-xl hover:bg-bakery-pink hover:text-white transition-colors"
                id="close-order-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-stone-400">Pick the Occasion</label>
              <div className="grid grid-cols-2 gap-3">
                {occasions.map(occ => (
                  <button
                    key={occ}
                    onClick={() => setOccasion(occ)}
                    className={`py-3 rounded-xl border-2 font-black text-xs transition-all ${
                      occasion === occ 
                        ? 'bg-bakery-dark text-white border-bakery-dark shadow-[4px_4px_0_#4ADE80]' 
                        : 'bg-stone-100 text-stone-400 border-stone-200 hover:border-bakery-dark hover:text-bakery-dark'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-[10px] font-black uppercase text-stone-400">Delivery Distance (KM)</label>
                <span className="bg-bakery-mint text-bakery-dark px-3 py-1 rounded-lg text-[10px] font-black">{distance} KM</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="20" 
                value={distance} 
                onChange={(e) => setDistance(parseInt(e.target.value))}
                className="w-full accent-bakery-pink h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex items-center gap-2 text-[10px] font-bold text-stone-400 italic bg-stone-50 p-3 rounded-xl border border-stone-100">
                <Info className="w-4 h-4 text-bakery-pink" />
                <span>Basic ₹50 covers first 2KM. Rates increase with distance.</span>
              </div>
            </div>

              <button 
                className="w-full bg-bakery-dark text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 shadow-[6px_6px_0_#4ADE80] hover:scale-[1.02] transition-all"
                onClick={() => {
                  confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#F9A8D4', '#FDE68A', '#6EE7B7']
                  });
                  onClose();
                }}
              >
              <Truck className="w-6 h-6" /> ADD TO BOX
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
