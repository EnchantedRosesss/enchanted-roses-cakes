/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Users, MapPin, ArrowUpRight, Star, X, MessageCircle, Send, Check } from 'lucide-react';
import { WORKSHOPS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Workshop } from '../types';

export const WorkshopSection: React.FC = () => {
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => {
      setSelectedWorkshop(null);
      setIsBooked(false);
    }, 5000);
  };

  return (
    <section id="workshops" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-10">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-8xl text-white">Master the <span className="text-bakery-pink italic">Art.</span></h2>
            <p className="text-stone-400 font-bold italic mt-4 text-xl">Learn the science behind our signature bakes from the comfort of your kitchen.</p>
          </div>
          <a href="/workshops" className="btn-retro-yellow">VIEW ALL CLASSES</a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {WORKSHOPS.map((workshop, idx) => (
            <motion.div
              key={workshop.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3.5rem] border-4 border-bakery-dark overflow-hidden group shadow-[12px_12px_0_#F43F5E]"
            >
              <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-5/12 relative overflow-hidden">
                  <img
                    src={workshop.image}
                    alt={workshop.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-bakery-yellow text-bakery-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase border-2 border-bakery-dark">
                      {workshop.level}
                    </span>
                  </div>
                </div>
                
                <div className="p-10 flex-1 flex flex-col">
                  <div className="text-bakery-pink font-black text-[10px] uppercase tracking-widest mb-4">
                    Next Date: {workshop.date}
                  </div>

                  <h3 className="text-3xl mb-4 group-hover:text-bakery-pink transition-colors">
                    {workshop.title}
                  </h3>
                  
                  <p className="text-stone-500 text-sm mb-8 font-bold italic leading-relaxed">
                    "{workshop.description}"
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-8 border-t-2 border-stone-100">
                    <div>
                      <span className="block text-stone-400 text-[10px] font-black uppercase mb-1">Tuition</span>
                      <span className="text-3xl font-black text-bakery-dark">₹{workshop.price}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedWorkshop(workshop)}
                      className="w-14 h-14 bg-bakery-mint rounded-2xl border-2 border-bakery-dark flex items-center justify-center shadow-[4px_4px_0_#4C0519] transition-transform hover:translate-y-[-4px]"
                    >
                      <ArrowUpRight className="w-8 h-8" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedWorkshop && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWorkshop(null)}
              className="absolute inset-0 bg-bakery-dark/95 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white text-bakery-dark rounded-[4rem] border-4 border-bakery-dark overflow-hidden flex flex-col md:flex-row shadow-[15px_15px_0_#4ADE80]"
            >
              {!isBooked ? (
                <>
                  <div className="md:w-5/12 bg-bakery-yellow p-10 flex flex-col justify-between">
                    <div>
                      <div className="bg-bakery-dark text-white w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-[3px_3px_0_white]">
                        <Calendar className="w-6 h-6" />
                      </div>
                      <h3 className="text-4xl font-black uppercase leading-tight mb-4">Secure <br /> Your Spot</h3>
                      <p className="text-sm font-bold opacity-70 italic mb-8">"{selectedWorkshop.title}"</p>
                      
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5" />
                          <span className="text-xs font-black uppercase">Limited Seats</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5" />
                          <span className="text-xs font-black uppercase">Main Studio</span>
                        </div>
                      </div>
                    </div>

                    <a 
                      href="https://wa.me/91XXXXXXXXXX" 
                      target="_blank" 
                      className="mt-10 bg-bakery-dark text-white px-6 py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-3 hover:bg-bakery-mint transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" /> JOIN WHATSAPP
                    </a>
                  </div>

                  <div className="flex-1 p-10">
                    <div className="flex justify-between items-center mb-10">
                      <span className="text-bakery-pink font-black uppercase tracking-widest text-xs">Registration Form</span>
                      <button onClick={() => setSelectedWorkshop(null)} className="p-2 bg-stone-100 rounded-xl hover:bg-bakery-pink hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleBooking} className="space-y-6">
                      <div>
                        <label className="block text-[10px] font-black uppercase mb-2">Your Name</label>
                        <input required type="text" className="w-full bg-stone-100 border-2 border-bakery-dark rounded-xl px-5 py-3 font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase mb-2">WhatsApp Number</label>
                        <input required type="tel" className="w-full bg-stone-100 border-2 border-bakery-dark rounded-xl px-5 py-3 font-bold" />
                      </div>
                      <div className="pt-4 border-t border-stone-200">
                        <div className="flex justify-between items-center mb-6">
                          <span className="font-black text-xl">₹{selectedWorkshop.price}</span>
                          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Tax Included</span>
                        </div>
                        <button type="submit" className="w-full bg-bakery-pink text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 shadow-[5px_5px_0_#4C0519] hover:scale-[1.02] transition-transform">
                          <Send className="w-6 h-6" /> BOOK CLASS
                        </button>
                      </div>
                    </form>
                  </div>
                </>
              ) : (
                <div className="w-full p-20 text-center space-y-8 bg-bakery-mint text-bakery-dark">
                  <div className="w-32 h-32 bg-bakery-dark rounded-full mx-auto flex items-center justify-center text-bakery-mint shadow-[8px_8px_0_white] animate-bounce">
                    <Check className="w-16 h-16" />
                  </div>
                  <h3 className="text-6xl font-black uppercase">Confirmed!</h3>
                  <p className="text-2xl font-bold italic">Check your WhatsApp for the joining materials and location pin. See you soon!</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
