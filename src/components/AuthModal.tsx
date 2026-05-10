/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="relative w-full max-w-md bg-white rounded-[3rem] border-4 border-bakery-dark shadow-[12px_12px_0_#4ADE80] overflow-hidden"
          >
            <div className="p-8 bg-bakery-yellow text-bakery-dark border-b-4 border-bakery-dark relative">
              <div className="bg-bakery-dark text-white p-3 rounded-2xl w-fit mb-4 shadow-[2px_2px_0_white] rotate-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tighter">
                {isLogin ? 'Welcome Back!' : 'Join The Club'}
              </h2>
              <p className="text-xs font-bold opacity-70 italic">Get exclusive access to secret recipes & early workshop bookings.</p>
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 p-2 bg-bakery-dark text-white rounded-xl hover:bg-white hover:text-bakery-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-10 space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                    <input type="text" placeholder="Aditi Kayathwal" className="w-full bg-stone-100 border-2 border-bakery-dark rounded-2xl py-4 pl-14 pr-6 font-bold outline-none focus:bg-white transition-colors" />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input type="email" placeholder="sweet@example.com" className="w-full bg-stone-100 border-2 border-bakery-dark rounded-2xl py-4 pl-14 pr-6 font-bold outline-none focus:bg-white transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Password</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input type="password" placeholder="••••••••" className="w-full bg-stone-100 border-2 border-bakery-dark rounded-2xl py-4 pl-14 pr-6 font-bold outline-none focus:bg-white transition-colors" />
                </div>
              </div>

              <button className="w-full bg-bakery-pink text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 shadow-[6px_6px_0_#4C0519] hover:translate-y-[-2px] hover:shadow-[8px_8px_0_#4C0519] transition-all">
                {isLogin ? 'LOG IN' : 'SIGN UP'} <ArrowRight className="w-6 h-6" />
              </button>

              <p className="text-center text-sm font-bold text-stone-400">
                {isLogin ? "Don't have an account?" : "Already a member?"}{' '}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-bakery-pink hover:underline"
                >
                  {isLogin ? 'Sign Up' : 'Log In'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
