/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Package, Search, Truck, Clock, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ORDERS } from '../constants';
import { Order } from '../types';

export const OrderTracker: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchId, setSearchId] = useState('');
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');

  const handleSearch = () => {
    setError('');
    const order = ORDERS.find(o => o.id.toUpperCase() === searchId.toUpperCase());
    if (order) {
      setFoundOrder(order);
    } else {
      setFoundOrder(null);
      if (searchId) setError('Order not found. Try CS-101 or CS-202.');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Processing': return <Clock className="w-6 h-6 text-bakery-yellow" />;
      case 'Baking': return <Package className="w-6 h-6 text-bakery-pink" />;
      case 'Ready': return <CheckCircle2 className="w-6 h-6 text-bakery-mint" />;
      case 'Out for Delivery': return <Truck className="w-6 h-6 text-bakery-accent" />;
      case 'Delivered': return <CheckCircle2 className="w-6 h-6 text-bakery-mint" />;
      default: return <Package className="w-6 h-6" />;
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-14 h-14 bg-bakery-yellow text-bakery-dark rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_#4C0519] hover:scale-110 transition-transform border-2 border-bakery-dark group relative"
      >
        <Package className="w-8 h-8 group-hover:rotate-12 transition-transform" />
        <span className="absolute right-20 bg-bakery-dark text-white px-3 py-1 rounded-lg text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/20 pointer-events-none">TRACK ORDER</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 sm:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-bakery-dark/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-bakery-cream rounded-[4rem] border-4 border-bakery-dark shadow-[12px_12px_0_#4C0519] overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 bg-bakery-pink text-white flex items-center justify-between border-b-4 border-bakery-dark">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-bakery-pink shadow-[3px_3px_0_#4C0519]">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter">Order Tracker</h3>
                    <p className="text-[10px] uppercase font-bold text-white/80 tracking-widest">Real-time baking status</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="bg-bakery-dark text-white p-2 rounded-xl hover:bg-white hover:text-bakery-dark transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-10 flex-1 overflow-y-auto space-y-8">
                <div className="relative">
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="Enter Order ID (e.g., CS-101)"
                    className="w-full bg-white border-4 border-bakery-dark py-6 pl-8 pr-20 rounded-[2.5rem] font-black text-xl placeholder:text-stone-300 focus:outline-none shadow-[6px_6px_0_rgba(244,63,94,0.1)]"
                  />
                  <button 
                    onClick={handleSearch}
                    className="absolute right-3 top-3 bottom-3 w-14 bg-bakery-accent border-2 border-bakery-dark rounded-[1.8rem] flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-transform shadow-[3px_3px_0_#4C0519]"
                  >
                    <Search className="w-6 h-6" />
                  </button>
                </div>

                {error && (
                  <p className="text-center font-black text-bakery-pink italic animate-bounce">
                    {error}
                  </p>
                )}

                {foundOrder ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-white p-8 rounded-[3rem] border-4 border-bakery-dark shadow-[8px_8px_0_rgba(78,222,128,0.2)]">
                      <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-stone-100">
                        <div>
                          <span className="block text-[10px] font-black uppercase text-stone-400 mb-1">Status</span>
                          <span className="text-3xl font-black text-bakery-dark flex items-center gap-3">
                            {getStatusIcon(foundOrder.status)}
                            {foundOrder.status}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] font-black uppercase text-stone-400 mb-1 tracking-widest">Delivery</span>
                          <span className="font-black text-bakery-accent">{foundOrder.estimatedDelivery}</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <span className="block text-[10px] font-black uppercase text-stone-400 mb-2">Order Items</span>
                        {foundOrder.items.map((item, i) => (
                          <div key={i} className="flex items-center justify-between bg-stone-50 p-4 rounded-xl border border-stone-200">
                            <span className="font-bold text-bakery-dark">{item}</span>
                            <ChevronRight className="w-4 h-4 text-stone-300" />
                          </div>
                        ))}
                        <div className="pt-4 flex items-center justify-between">
                          <span className="font-black text-bakery-dark">TOTAL PAID</span>
                          <span className="text-2xl font-black text-bakery-mint">₹{foundOrder.total}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-8 rounded-[3rem] bg-bakery-yellow/10 border-4 border-dashed border-bakery-yellow flex items-center gap-6">
                      <div className="w-16 h-16 bg-bakery-yellow rounded-2xl flex items-center justify-center border-2 border-bakery-dark rotate-3 shrink-0">
                        <Truck className="w-8 h-8 text-bakery-dark" />
                      </div>
                      <p className="text-sm font-bold text-bakery-dark italic leading-relaxed">
                        "Your sweet treat is being crafted with organic love. We'll send an SMS when it's out for delivery!"
                      </p>
                    </div>
                  </motion.div>
                ) : !error && (
                  <div className="py-12 text-center space-y-6">
                    <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-stone-300">
                      <Search className="w-10 h-10 text-stone-300" />
                    </div>
                    <p className="text-stone-400 font-bold italic">Search for your order to see live updates...</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
