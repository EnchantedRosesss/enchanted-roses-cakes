import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBasket, Trash2, Plus, Minus, CreditCard, ArrowRight, Heart, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link, useLocation } from 'react-router-dom';
import confetti from 'canvas-confetti';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useStore();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'paytm' | 'upi' | 'card' | 'pickup'>('paytm');

  useEffect(() => {
    if ((location.state as any)?.justAdded) {
      // Gentle bakery-themed confetti (pastel pinks, yellows, mints)
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti({ 
          ...defaults, 
          particleCount, 
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#F9A8D4', '#FDE68A', '#6EE7B7', '#FFFFFF']
        });
        confetti({ 
          ...defaults, 
          particleCount, 
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#F9A8D4', '#FDE68A', '#6EE7B7', '#FFFFFF']
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [location.state]);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = paymentMethod === 'pickup' ? 0 : (subtotal > 0 ? 49 : 0);
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsProcessing(true);
    
    // Simulate Secure Transaction
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white border-4 border-bakery-dark p-12 rounded-[3.5rem] text-center shadow-[15px_15px_0_#4ADE80]"
        >
          <div className="w-24 h-24 bg-bakery-mint rounded-full flex items-center justify-center border-4 border-bakery-dark mx-auto mb-8">
            <Sparkles className="w-12 h-12 text-bakery-dark" />
          </div>
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">Order Success!</h2>
          <p className="text-stone-500 font-bold italic mb-8">
            {paymentMethod === 'pickup' 
              ? 'Your order is confirmed for pickup! See you soon at the studio.' 
              : 'Your transaction was secure! Our bakers are already whisking away.'}
          </p>
          <Link to="/" className="btn-retro w-full inline-block">
            BACK TO HOME
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-6xl md:text-8xl mb-16 text-bakery-dark leading-tight flex items-center gap-6">
          Your <span className="text-white italic bg-bakery-pink px-6 -rotate-2 inline-block">Cart</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Cart List */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="popLayout">
              {cart.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border-4 border-bakery-dark p-20 rounded-[3.5rem] text-center shadow-[12px_12px_0_rgba(0,0,0,0.05)] relative overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-stone-50 rounded-full border-4 border-stone-100/50" />
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-stone-50 rounded-full border-4 border-stone-100/50" />
                  
                  <div className="relative z-10 font-black">
                    <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center border-4 border-dashed border-stone-200 mx-auto mb-8">
                       <ShoppingBasket className="w-10 h-10 text-stone-300" />
                    </div>
                    <h3 className="text-4xl text-bakery-dark mb-4 uppercase tracking-tighter">Your cart is empty</h3>
                    <p className="text-stone-400 font-bold italic mb-10 max-w-sm mx-auto">
                      "A cake box without cake is just a box. Let's fill it with something extraordinary!"
                    </p>
                    <Link 
                      to="/catalog" 
                      className="btn-retro px-12 py-5 inline-flex items-center gap-3 bg-bakery-pink text-white shadow-[6px_6px_0_#9F1239]"
                    >
                      SHOP NOW <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      className="bg-white border-4 border-bakery-dark p-6 rounded-[2.5rem] flex items-center gap-6 shadow-[8px_8px_0_rgba(0,0,0,0.05)] relative group"
                    >
                      <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-bakery-dark shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="text-xl font-black uppercase tracking-tighter">{item.name}</h4>
                        <p className="text-stone-400 font-bold italic text-sm mb-2">
                          {item.id.startsWith('mystery') ? (
                            <span className="text-bakery-mint">🎁 Exclusive Mystery Rewards</span>
                          ) : item.category}
                        </p>
                        {item.description && item.id.startsWith('mystery') && (
                          <div className="bg-stone-50 p-3 rounded-xl border border-stone-100 mb-2">
                             <p className="text-[10px] font-black uppercase text-stone-400 mb-1">Included in your scoop:</p>
                             <p className="text-xs font-bold text-bakery-dark">{item.description}</p>
                          </div>
                        )}
                        <div className="text-2xl font-black text-bakery-pink">₹{item.price}</div>
                      </div>

                      <div className="flex items-center gap-2 bg-stone-100 p-2 rounded-2xl border-2 border-bakery-dark">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-white rounded-lg transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-black">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-white rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-3 text-stone-300 hover:text-bakery-pink transition-colors"
                      >
                        <Trash2 className="w-6 h-6" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>

            {cart.length > 0 && (
              <div className="bg-white border-4 border-bakery-dark p-10 rounded-[3rem] shadow-[8px_8px_0_rgba(0,0,0,0.05)]">
                <h3 className="text-2xl font-black mb-8 uppercase tracking-tighter flex items-center gap-3">
                  <CreditCard className="w-6 h-6 text-bakery-pink" />
                  Select Payment Method
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { id: 'paytm', label: 'Paytm', icon: '₹' },
                    { id: 'upi', label: 'UPI / PhonePe', icon: '⚡' },
                    { id: 'card', label: 'Cards', icon: '💳' },
                    { id: 'pickup', label: 'Cash on Pickup', icon: '🏪' },
                  ].map(method => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as any)}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                        paymentMethod === method.id 
                          ? 'bg-bakery-dark text-white border-bakery-dark shadow-[4px_4px_0_#4ADE80]' 
                          : 'bg-stone-50 border-stone-200 hover:border-bakery-pink'
                      }`}
                    >
                      <span className="text-xl">{method.icon}</span>
                      <span className="text-[10px] font-black uppercase whitespace-nowrap">{method.label}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-[10px] font-bold text-stone-400 italic">
                  * Cash on Delivery is not available for Mystery Scoops or Premium Cakes to ensure freshness and commitment.
                </p>
              </div>
            )}
          </div>

          {/* Checkout Summary */}
          <div className="sticky top-32">
            <div className="bg-bakery-dark text-white p-10 rounded-[3rem] shadow-[12px_12px_0_#4ADE80] border-4 border-white">
              <h3 className="text-3xl font-black mb-8 uppercase tracking-tighter">Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-stone-400 font-bold italic">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone-400 font-bold italic">
                  <span>Delivery ({paymentMethod === 'pickup' ? 'Pickup' : 'Studio Ship'})</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between text-2xl font-black">
                  <span>Total</span>
                  <span className="text-bakery-yellow">₹{total}</span>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handleCheckout}
                  disabled={isProcessing || cart.length === 0}
                  className={`w-full bg-bakery-pink hover:bg-white hover:text-bakery-dark text-white py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3 shadow-[0_6px_0_#9F1239] active:shadow-none active:translate-y-1 relative overflow-hidden ${isProcessing ? 'opacity-70' : ''}`}
                >
                  {isProcessing ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      className="w-6 h-6 border-4 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      {paymentMethod === 'pickup' ? 'CONFIRM PICKUP' : 'SECURE CHECKOUT'}
                    </>
                  )}
                </button>
                <div className="flex items-center justify-center gap-2 opacity-40 text-[10px] font-black uppercase tracking-widest text-center">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  {paymentMethod.toUpperCase()} SECURE GATEWAY
                </div>
              </div>
            </div>
            
            <div className="mt-8 bg-bakery-yellow border-4 border-bakery-dark p-6 rounded-[2.5rem] flex items-center gap-4 shadow-[6px_6px_0_#4C0519]">
              <Heart className="w-8 h-8 text-bakery-pink" />
              <div>
                <p className="text-xs font-black uppercase tracking-tighter leading-tight">Your Wishlist has items!</p>
                <Link to="/wishlist" className="text-[10px] font-bold underline italic text-bakery-dark/60">View and add them to cart →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
