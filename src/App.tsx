/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { WorkshopSection } from './components/WorkshopSection';
import { VideoSection } from './components/VideoSection';
import { DailySweetFix } from './components/DailySweetFix';
import { TrustSection } from './components/TrustSection';
import { Footer } from './components/Footer';
import { SweetBot } from './components/SweetBot';
import { OrderTracker } from './components/OrderTracker';
import { MessageCircle, Sparkles, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { StoreProvider } from './context/StoreContext';

// Pages
import Catalog from './pages/Catalog';
import MysteryScoop from './pages/MysteryScoop';
import CustomOrders from './pages/CustomOrders';
import Workshops from './pages/Workshops';
import Dashboard from './pages/Dashboard';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Home() {
  const [showFact, setShowFact] = useState(false);
  const facts = [
    "Did you know? Vanilla is actually an orchid! 🌸",
    "Chocolate was once used as currency by the Aztecs. 🍫",
    "The world's most expensive cake cost $75 million! 💸",
    "Baking is basically chemistry you can eat. 🔬"
  ];
  const randomFact = facts[Math.floor(Math.random() * facts.length)];

  return (
    <>
      <Hero />
      
      {/* Tip of the Day - Easter Egg Trigger */}
      <section className="bg-bakery-yellow py-12 border-y-4 border-bakery-dark overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="flex items-center gap-12"
        >
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 cursor-help" onClick={() => setShowFact(true)}>
              <Sparkles className="w-6 h-6 text-bakery-dark" />
              <span className="text-xl font-black uppercase tracking-widest text-bakery-dark">Tip of the Day: Use room temp eggs for fluffier sponges!</span>
            </div>
          ))}
        </motion.div>
      </section>

      <AnimatePresence>
        {showFact && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-bakery-dark/50 backdrop-blur-sm"
            onClick={() => setShowFact(false)}
          >
            <div className="bg-bakery-pink border-4 border-bakery-dark p-12 rounded-[3rem] text-center shadow-[15px_15px_0_white] max-w-lg">
              <h4 className="text-white text-4xl mb-6">Sweet Fact! 🍭</h4>
              <p className="text-white text-2xl font-bold italic mb-8">{randomFact}</p>
              <button className="bg-white text-bakery-dark px-10 py-4 rounded-2xl font-black border-2 border-bakery-dark shadow-[4px_4px_0_#4C0519]">COOL!</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* About Section Short */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-bakery-pink uppercase tracking-[0.3em] text-[10px] font-black mb-8 block">Est. 2024</span>
          <h2 className="text-5xl md:text-7xl mb-10 leading-tight">Crafting Artisan <span className="text-bakery-pink italic underline decoration-bakery-yellow decoration-8 underline-offset-8">Chaos.</span></h2>
          <p className="text-xl md:text-2xl text-bakery-dark font-bold italic leading-relaxed">
            "We believe cakes should be messy, vibrant, and unapologetically delicious. From our home kitchen to your celebration, we're here to make life sweeter, one crumb at a time."
          </p>
        </div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-bakery-yellow/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-bakery-pink/10 rounded-full blur-3xl" />
      </section>

      <ProductGrid />
      <DailySweetFix />
      <TrustSection />
      
      <div className="bg-bakery-dark py-24">
        <WorkshopSection />
      </div>
      
      <VideoSection />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen selection:bg-bakery-pink selection:text-white">
          <Navbar />
          
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/scoops" element={<MysteryScoop />} />
              <Route path="/custom-orders" element={<CustomOrders />} />
              <Route path="/workshops" element={<Workshops />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/catalog" element={<Catalog />} />
            </Routes>
          </main>

          <Footer />
          
          {/* Floating Actions */}
          <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
             <button 
               onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
               className="w-14 h-14 bg-white text-bakery-dark rounded-2xl flex items-center justify-center border-2 border-bakery-dark shadow-[4px_4px_0_#4C0519] hover:bg-bakery-pink hover:text-white transition-all active:translate-y-1 active:shadow-none"
               title="Scroll to Contact"
             >
               <ChevronDown className="w-8 h-8 opacity-20" />
             </button>
             <OrderTracker />
             <a 
               href="https://wa.me/919599200078" 
               target="_blank" 
               rel="noreferrer"
               className="w-14 h-14 bg-[#25D366] text-white rounded-2xl flex items-center justify-center border-2 border-bakery-dark shadow-[4px_4px_0_#4C0519] hover:scale-110 transition-transform active:translate-y-1 active:shadow-none"
             >
               <MessageCircle className="w-8 h-8" />
             </a>
             <SweetBot />
          </div>
        </div>
      </Router>
    </StoreProvider>
  );
}

