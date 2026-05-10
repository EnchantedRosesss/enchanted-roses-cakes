/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShoppingBasket, Menu, X, Instagram, Youtube, Heart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { AuthModal } from './AuthModal';
import { useStore } from '../context/StoreContext';

import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { cart, wishlist } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const handleLogoClick = (e: React.MouseEvent) => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount === 3) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#F43F5E', '#FDE68A', '#4ADE80', '#4C0519']
      });
      setClickCount(0);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setClickCount(0), 3000);
    return () => clearTimeout(timer);
  }, [clickCount]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '/#catalog' },
    { name: 'Custom', href: '/custom-orders' },
    { name: 'Workshops', href: '/workshops' },
    { name: 'Scoops 🍭', href: '/scoops' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-white border-b-4 border-bakery-dark py-3 px-2 shadow-[4px_4px_0_rgba(0,0,0,0.1)]' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" onClick={handleLogoClick} className="font-serif text-2xl font-black tracking-tighter text-bakery-dark flex items-center gap-2 group">
          <div className="w-10 h-10 bg-bakery-pink border-2 border-bakery-dark rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-[2px_2px_0_#4C0519]">
            <ShoppingBasket className="w-6 h-6" />
          </div>
          <span className="hidden sm:block">The Cake Stop</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-bakery-dark">
          {navLinks.map(link => (
            <Link key={link.name} to={link.href} className="hover:text-bakery-pink transition-colors">
              {link.name}
            </Link>
          ))}
          <div className="h-4 w-px bg-bakery-dark/20 mx-2" />
          
          <div className="flex items-center gap-6">
            <Link to="/wishlist" className="relative group p-1">
              <Heart className={`w-5 h-5 transition-colors ${wishlist.length > 0 ? 'fill-bakery-pink text-bakery-pink' : 'text-bakery-dark group-hover:text-bakery-pink'}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-bakery-dark text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            
            <Link to="/cart" className="relative group p-1">
              <ShoppingBag className="w-5 h-5 text-bakery-dark group-hover:text-bakery-pink transition-colors" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-bakery-pink text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cart.length.toString().padStart(1, '0')}
                </span>
              )}
            </Link>
            
            <Link 
              to="/dashboard"
              className="hover:text-bakery-pink transition-colors"
            >
              Dashboard
            </Link>
          </div>

          <button 
            onClick={() => setIsAuthOpen(true)}
            className="btn-retro text-xs py-2 px-6"
          >
            Sign In
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-bakery-dark">
          <Menu className="w-8 h-8" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-bakery-cream z-50 flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="font-serif text-3xl font-bold text-bakery-accent">The Cake Stop</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X className="w-8 h-8 text-stone-600" />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-3xl font-serif text-stone-800">
              {navLinks.map(link => (
                <Link key={link.name} to={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-bakery-warm">
              <p className="text-sm uppercase tracking-widest text-stone-400 mb-4">Find us on</p>
              <div className="flex gap-6">
                <Instagram className="w-8 h-8 text-stone-600" />
                <Youtube className="w-8 h-8 text-stone-600" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </nav>
  );
};
