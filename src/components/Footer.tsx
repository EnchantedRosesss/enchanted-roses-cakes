/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Instagram, Youtube, Mail, Phone, MapPin, Heart, ShoppingBasket, Cherry } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const [showSecret, setShowSecret] = useState(false);

  return (
    <footer className="bg-stone-50 pt-24 pb-12 border-t border-stone-100 overflow-hidden relative">
      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-bakery-dark/40 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-10 rounded-3xl border border-stone-100 shadow-2xl max-w-sm text-center space-y-6"
            >
               <Cherry className="w-12 h-12 text-bakery-pink mx-auto" />
               <h3 className="text-2xl font-bold tracking-tight text-bakery-dark">Sweet Discovery!</h3>
               <p className="text-stone-500 font-medium italic">
                 "Use code <span className="text-bakery-pink font-bold">SWEETSECRET</span> for 15% off your next artisanal treat."
               </p>
               <button 
                 onClick={() => setShowSecret(false)}
                 className="w-full bg-bakery-dark text-white py-4 rounded-xl font-bold text-sm hover:bg-bakery-pink transition-all active:scale-95"
               >
                 Got it!
               </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="/" className="text-xl font-bold tracking-tight text-bakery-dark flex items-center gap-2">
              <div className="w-8 h-8 bg-bakery-dark rounded-lg flex items-center justify-center text-white">
                <ShoppingBasket className="w-5 h-5" />
              </div>
              The Cake Stop
            </a>
            <p className="text-stone-500 text-sm leading-relaxed max-w-xs font-medium">
              Elevating the art of home baking through professional craftsmanship and communal learning.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/the.cake_stop" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-bakery-pink transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://youtube.com/@TheCakeStop-s7t" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-bakery-pink transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
             <h4 className="font-bold text-bakery-dark uppercase tracking-widest text-[10px] mb-6">Explore</h4>
             <ul className="space-y-3 text-[13px] text-stone-500 font-semibold">
               <li><Link to="/#catalog" className="hover:text-bakery-pink transition-colors">Artisanal Cakes</Link></li>
               <li><Link to="/workshops" className="hover:text-bakery-pink transition-colors">Masterclasses</Link></li>
               <li><Link to="/scoops" className="hover:text-bakery-pink transition-colors">Mystery Scoops</Link></li>
               <li><Link to="/custom-orders" className="hover:text-bakery-pink transition-colors">Custom Orders</Link></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-bakery-dark uppercase tracking-widest text-[10px] mb-6">Connect</h4>
             <ul className="space-y-4 text-[13px] text-stone-500 font-semibold">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-stone-300" />
                  <span>thecakestop.official@gmail.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-stone-300" />
                  <span>+91 95992 00078</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-stone-300" />
                  <span>New Delhi, India</span>
                </li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-bakery-dark uppercase tracking-widest text-[10px] mb-6">Stay Inspired</h4>
             <p className="text-[13px] text-stone-500 mb-4 font-semibold">Join our weekly baking journal.</p>
             <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="flex-1 bg-white border border-stone-200 rounded-lg py-2.5 px-4 text-[13px] focus:outline-none focus:border-bakery-pink transition-colors" 
                />
                <button className="bg-bakery-dark text-white px-4 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-bakery-pink transition-all">
                  Sign Up
                </button>
             </div>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-200/60 flex flex-col md:flex-row items-center justify-between gap-6">
           <p className="text-[10px] text-stone-400 font-bold tracking-tight">© 2026 THE CAKE STOP. HANDCRAFTED WITH PRECISION.</p>
           <div className="flex gap-6 text-[10px] text-stone-400 font-bold uppercase tracking-widest">
              <button onClick={() => alert("Privacy Policy:\nWe protect your data with the same care as our secret cake recipes!")} className="hover:text-bakery-dark transition-colors cursor-pointer">Privacy</button>
              <button onClick={() => alert("Terms:\nBy ordering, you agree to our house rules: maximum 3 mystery scoops per day.")} className="hover:text-bakery-dark transition-colors cursor-pointer">Terms</button>
           </div>
        </div>
      </div>
    </footer>
  );
};
