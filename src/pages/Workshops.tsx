import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WORKSHOPS, TESTIMONIALS } from '../constants';
import { MessageCircle, Star, Users, CheckCircle, ArrowRight, PlayCircle } from 'lucide-react';

export default function Workshops() {
  const [selectedWorkshop, setSelectedWorkshop] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-bakery-pink text-white px-5 py-2 rounded-2xl mb-8 border-2 border-bakery-dark shadow-[4px_4px_0px_#4C0519]"
            >
              <Users className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-black">Level Up Your Skills</span>
            </motion.div>
            <h1 className="text-7xl md:text-9xl text-bakery-dark leading-[0.85] mb-8">
              Bake Like the <br />
              <span className="text-white italic bg-bakery-dark px-4 rotate-1 inline-block">Masters.</span>
            </h1>
          </div>
          <div className="bg-white p-8 rounded-[3rem] border-4 border-bakery-dark shadow-[8px_8px_0_#FDE68A] max-w-sm">
            <h3 className="text-xl mb-4">Join our community</h3>
            <p className="text-stone-500 font-bold italic mb-6">Get daily tips, event alerts, and exclusive discounts in our WhatsApp lounge.</p>
            <a 
              href="https://wa.me/yournumber" 
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-2xl border-2 border-bakery-dark shadow-[4px_4px_0_#4C0519] font-black hover:scale-105 transition-transform"
            >
              <MessageCircle className="w-6 h-6" />
              JOIN WHATSAPP GROUP
            </a>
          </div>
        </div>

        {/* Course List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          {WORKSHOPS.map((workshop) => (
            <motion.div
              key={workshop.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-[3.5rem] border-4 border-bakery-dark shadow-[12px_12px_0_#4C0519] overflow-hidden group"
            >
              <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-2/5 relative">
                  <img
                    src={workshop.image}
                    alt={workshop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-bakery-dark/20 mix-blend-overlay" />
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="bg-bakery-yellow text-bakery-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase border-2 border-bakery-dark shadow-[2px_2px_0_#000]">
                      {workshop.level}
                    </span>
                  </div>
                </div>
                
                <div className="p-10 flex-1 flex flex-col">
                  <div className="text-bakery-pink font-black text-xs uppercase tracking-[0.2em] mb-4">{workshop.date}</div>
                  <h3 className="text-3xl mb-4 group-hover:text-bakery-pink transition-colors">
                    {workshop.title}
                  </h3>
                  <p className="text-stone-500 font-bold italic mb-8 leading-relaxed">
                    "{workshop.description}"
                  </p>

                  <div className="mt-auto pt-8 border-t-2 border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="block text-stone-400 text-[10px] uppercase font-black mb-1">Class Fee</span>
                      <span className="text-3xl font-black text-bakery-dark">₹{workshop.price}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedWorkshop(workshop.id)}
                      className="w-14 h-14 bg-bakery-mint rounded-2xl border-2 border-bakery-dark flex items-center justify-center shadow-[4px_4px_0_#4C0519] hover:translate-y-[-4px] transition-transform"
                    >
                      <ArrowRight className="w-8 h-8" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-32">
          <h2 className="text-5xl text-center mb-16">Stories from <span className="text-bakery-pink italic">Our Students.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-10 rounded-[3rem] border-4 border-bakery-dark shadow-[8px_8px_0_#4ADE80]">
                 <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-5 h-5 text-bakery-yellow fill-bakery-yellow" />)}
                 </div>
                 <p className="text-xl font-bold italic text-bakery-dark mb-8">"{t.text}"</p>
                 <div className="flex items-center justify-between">
                   <span className="font-black border-l-4 border-bakery-pink pl-4">{t.userName}</span>
                   <span className="text-xs uppercase bg-stone-100 px-4 py-2 rounded-xl font-black tracking-widest text-stone-500">
                     {t.workshopName}
                   </span>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Registration Modal (Simulated) */}
        {selectedWorkshop && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-bakery-dark/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-12 rounded-[4rem] border-4 border-bakery-dark shadow-[12px_12px_0_#FDE68A] max-w-lg w-full"
            >
              <h3 className="text-3xl mb-2">Secure Your Seat</h3>
              <p className="text-stone-500 font-bold italic mb-8">We'll send the Google Meet link and ingredient list via email.</p>
              
              <div className="space-y-6">
                <input type="email" placeholder="Email Address" className="w-full bg-stone-50 border-4 border-bakery-dark rounded-[2rem] p-5 font-black focus:ring-0" />
                <button 
                  onClick={() => setSelectedWorkshop(null)}
                  className="w-full btn-retro py-5 text-xl"
                >
                  RESERVE SLOT
                </button>
                <button 
                  onClick={() => setSelectedWorkshop(null)}
                  className="w-full text-stone-400 font-black hover:text-bakery-dark transition-colors"
                >
                  MAYBE LATER
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
