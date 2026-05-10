import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Heart, ShoppingBasket, Search as SearchIcon, Filter, ArrowRight, Video, Check, Info, CreditCard, Sparkles, Trophy, AlertTriangle, RotateCcw, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { MYSTERY_POOL } from '../constants';
import { MysteryOffer } from '../types';
import { useStore } from '../context/StoreContext';

const PRICING_TIERS = [
  { 
    id: 1, 
    label: '1 Lucky Scoop', 
    price: 189, 
    balls: 3, 
    description: 'Single Mystery Spin', 
    scoops: 1,
    features: ['3 Surprise Items', 'Standard Packaging']
  },
  { 
    id: 2, 
    label: 'Double Treat', 
    price: 349, 
    balls: 6, 
    description: '2 Spins • Save ₹29', 
    popular: false, 
    scoops: 2,
    features: ['6 Surprise Items', 'Bubble Mailer', 'Free Sticker Pack']
  },
  { 
    id: 3, 
    label: 'Ultimate Pack', 
    price: 499, 
    balls: 9, 
    description: '3 Spins • Save ₹68', 
    popular: true, 
    scoops: 3,
    features: ['9 Surprise Items', 'Premium Box', 'VIP Mystery Badge', 'Priority Processing']
  }
];

const VIDEO_UPGRADES = [
  { 
    id: 'none', 
    label: 'Standard', 
    price: 0, 
    features: ['Just the Scoop', 'In-App Reveal']
  },
  { 
    id: 'basic', 
    label: 'Basic Reveal', 
    price: 89, 
    description: 'Aesthetic opening video 🎬', 
    slots: 5,
    features: ['Aesthetic Video', 'Background Music', 'Unboxing Clips']
  },
  { 
    id: 'premium', 
    label: 'Premium Featured', 
    price: 169, 
    description: 'Edited Reel + IG Tagging ✨', 
    slots: 2,
    features: ['Cinematic Reel Edit', 'Instagram Tagging', 'Priority Shipping', 'Custom Note']
  }
];

export default function MysteryScoop() {
  const { addToCart } = useStore();
  const [selectedTier, setSelectedTier] = useState(1);
  const [selectedVideo, setSelectedVideo] = useState('none');
  const [isSpinning, setIsSpinning] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'paid'>('idle');
  const [remainingInSession, setRemainingInSession] = useState(0);
  const [availableSpins, setAvailableSpins] = useState(0);
  const [result, setResult] = useState<MysteryOffer[]>([]);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [scoopedBall, setScoopedBall] = useState<number>(0);
  const [dailyScoops, setDailyScoops] = useState(0);
  const [isActivatedForSpin, setIsActivatedForSpin] = useState(false);
  const navigate = useNavigate();

  const currentTier = PRICING_TIERS.find(t => t.id === selectedTier)!;
  const currentVideo = VIDEO_UPGRADES.find(v => v.id === selectedVideo)!;
  
  // Price is per scoop if we are in a session
  const unitPrice = Math.floor(currentTier.price / currentTier.scoops);
  const totalPrice = unitPrice + currentVideo.price;

  const playShufflingSound = () => {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2042/2042-preview.mp3');
    audio.volume = 0.5;
    audio.play().catch(e => console.log('Audio blocked:', e));
  };

  const handlePayment = () => {
    // Check if new session exceeds daily limit
    if (remainingInSession === 0 && dailyScoops + currentTier.scoops > 3) {
      alert("This would exceed your daily limit of 3 scoops!");
      return;
    }
    
    setPaymentStatus('processing');
    
    // Simulate Payment Gateway (Paytm/UPI)
    setTimeout(() => {
      setPaymentStatus('paid');
      setAvailableSpins(1); // Exactly 1 spin unlocked per payment
      
      // If we just started a session, initialize remaining commitment
      if (remainingInSession === 0) {
        setRemainingInSession(currentTier.scoops);
      }
      
      setIsActivatedForSpin(false); // Force manual activation step
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#4ADE80', '#FFFFFF', '#FDE68A']
      });
    }, 2000);
  };

  const handleScoop = () => {
    if (isSpinning || availableSpins <= 0 || paymentStatus !== 'paid' || !isActivatedForSpin) return;
    
    setIsSpinning(true);
    setScoopedBall(0);
    playShufflingSound();

    // Simulate gumball machine excitement
    setTimeout(() => {
      const selections: MysteryOffer[] = [];
      const pool = [...MYSTERY_POOL];
      
      for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        selections.push(pool[randomIndex]);
      }

      setResult(prev => [...prev, ...selections]);
      setIsSpinning(false);
      setHasPlayed(true);
      setAvailableSpins(0); 
      setDailyScoops(prev => prev + 1);
      setRemainingInSession(prev => prev - 1);
      
      // Automatic cart addition logic
      const mysteryItem: any = {
        id: `mystery-${Date.now()}`,
        name: `Mystery Fun Scoop`,
        price: 0, // Already paid via handlePayment
        image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=400',
        description: `${selections.map(s => s.name).join(', ')}`,
        category: 'Daily'
      };
      addToCart(mysteryItem);
      
      // End session/payment state immediately after spin
      setPaymentStatus('idle');
      setIsActivatedForSpin(false);

      setScoopedBall(3);

      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#F43F5E', '#4ADE80', '#FDE68A']
      });
    }, 2500);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 bg-bakery-dark text-white px-6 py-2 rounded-full mb-8 border-2 border-white shadow-[4px_4px_0px_#F43F5E]"
          >
            <Trophy className="w-5 h-5 text-bakery-yellow" />
            <span className="text-xs font-black uppercase tracking-widest">The Gumball Experience</span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl mb-6 text-bakery-dark leading-tight">
            Lucky <span className="text-white italic bg-bakery-pink px-6 -rotate-2 inline-block">Scoops!</span>
          </h1>
          
          <p className="text-xl text-stone-600 font-bold italic max-w-2xl mx-auto">
            "Step up to the gumball machine! Every scoop drops 3 giant mystery dessert balls into your bucket."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Interactive Machine */}
          <div className="sticky top-32">
            <div className="relative max-w-sm mx-auto">
              <div className="relative">
                {/* Possible Rewards Legend (Transparency requested) */}
                <div className="absolute -left-12 top-0 transform -rotate-12 z-30">
                  <div className="bg-white border-2 border-bakery-dark p-3 rounded-2xl shadow-[4px_4px_0_#FDE68A]">
                    <span className="text-[10px] font-black uppercase block mb-2 opacity-50">Possible Rewards:</span>
                    <div className="space-y-1">
                      {MYSTERY_POOL.slice(0, 4).map(p => (
                        <div key={p.id} className="text-[10px] font-bold flex items-center gap-1">
                          <Check className="w-3 h-3 text-bakery-mint" /> {p.name}
                        </div>
                      ))}
                      <div className="text-[10px] font-bold text-bakery-pink">...and much more!</div>
                    </div>
                  </div>
                </div>

                {/* Glass Bowl */}
                <div className="aspect-square bg-blue-50/40 rounded-full border-4 border-bakery-dark relative flex items-center justify-center overflow-hidden z-20 shadow-[inset_0_4px_20px_rgba(255,255,255,0.8),0_20px_50px_rgba(0,0,0,0.1)]">
                   <div className="relative w-full h-full flex flex-wrap justify-center items-end p-8 translate-y-4">
                      {[...Array(25)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ x: Math.random() * 40 - 20, y: Math.random() * 40 - 20 }}
                          animate={isSpinning ? {
                            x: [Math.random() * 140 - 70, Math.random() * 140 - 70, 0],
                            y: [Math.random() * -180, Math.random() * -80, 0],
                            rotate: [0, 360, 0, 180, 0],
                          } : { y: [0, 3, 0] }}
                          transition={{ 
                            repeat: isSpinning ? Infinity : 0, 
                            duration: isSpinning ? 0.2 : 3 + Math.random(),
                            ease: "linear"
                          }}
                          className={`w-9 h-9 rounded-full border-2 border-bakery-dark shadow-[1px_1px_0px_rgba(0,0,0,0.1)] flex items-center justify-center m-[-2px] ${
                            ['bg-bakery-pink', 'bg-bakery-mint', 'bg-bakery-yellow', 'bg-purple-400', 'bg-orange-400'][i % 5]
                          }`}
                        >
                          <div className="w-2 h-2 bg-white/40 rounded-full blur-[0.5px] -mt-2 -ml-2" />
                        </motion.div>
                      ))}
                   </div>
                   <div className="absolute top-10 left-10 w-12 h-32 bg-white/30 blur-2xl rounded-full -rotate-45 pointer-events-none" />
                </div>

                {/* Neck */}
                <div className="w-20 h-10 bg-bakery-pink border-x-4 border-bakery-dark mx-auto -mt-4 z-10" />

                {/* Base Body */}
                <div className="bg-bakery-pink rounded-t-3xl rounded-b-[4rem] border-4 border-bakery-dark p-8 flex flex-col items-center justify-center gap-6 relative z-0 -mt-2 shadow-[12px_12px_0_#4C0519]">
                  
                  {/* Spinning Lever */}
                  <div 
                    onClick={handleScoop}
                    className={`w-24 h-24 bg-bakery-dark rounded-full border-4 border-white shadow-inner flex items-center justify-center relative transition-all ${isSpinning || availableSpins <= 0 || paymentStatus !== 'paid' || !isActivatedForSpin ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer active:scale-95 group'}`}
                  >
                    <motion.div 
                      animate={isSpinning ? { rotate: 360 * 6 } : {}}
                      transition={{ duration: 2.5, ease: 'easeInOut' }}
                      className="w-14 h-4 bg-white rounded-full group-hover:bg-bakery-yellow transition-colors" 
                    />
                  </div>
                  
                  {/* Prize Outlet Area */}
                  <div className="mt-4 flex flex-col items-center">
                     <div className="bg-bakery-dark w-44 h-28 rounded-t-[3rem] border-x-4 border-t-4 border-white flex items-center justify-center gap-2 px-4 overflow-visible relative">
                        <AnimatePresence>
                          {scoopedBall > 0 && (
                            <div className="flex flex-wrap justify-center gap-1.5 translate-y-2">
                               {[...Array(Math.min(scoopedBall, 3))].map((_, i) => (
                                <motion.div
                                  role="img"
                                  key={i}
                                  initial={{ y: -80, opacity: 0, scale: 0.5 }}
                                  animate={{ y: 0, opacity: 1, scale: 1.2 }}
                                  transition={{ delay: i * 0.4, type: 'spring' }}
                                  className={`w-12 h-12 rounded-full border-2 border-white shadow-xl ${['bg-bakery-pink', 'bg-bakery-mint', 'bg-bakery-yellow'][i % 3]}`}
                                />
                              ))}
                            </div>
                          )}
                        </AnimatePresence>
                     </div>
                  </div>

                  <div className="w-full text-center">
                    {paymentStatus === 'paid' ? (
                      <button
                        onClick={handleScoop}
                        disabled={isSpinning || availableSpins <= 0 || !isActivatedForSpin}
                        className={`btn-retro scale-110 shadow-[6px_6px_0_#4C0519] py-3 uppercase w-full ${!isActivatedForSpin ? 'bg-stone-400 text-white cursor-not-allowed' : 'bg-bakery-mint text-bakery-dark animate-pulse'}`}
                      >
                        {isSpinning ? 'SPINNING...' : !isActivatedForSpin ? 'LOCKED' : 'PULL LEVER NOW!'}
                      </button>
                    ) : (
                      <div className="text-white font-black text-xs uppercase tracking-widest opacity-50">
                        {dailyScoops >= 3 ? 'DAILY LIMIT REACHED' : 'Pay to unlock lever'}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-bakery-mint text-bakery-dark px-4 py-2 rounded-2xl border-2 border-bakery-dark shadow-[4px_4px_0px_#4C0519] font-black text-xs animate-bounce rotate-12 z-50">
                {dailyScoops >= 3 ? 'NO SCOOPS LEFT' : `${3 - dailyScoops} DAILY SLOTS LEFT`}
              </div>

              {dailyScoops >= 3 && availableSpins === 0 && (
                <div className="absolute inset-0 z-[60] bg-bakery-dark/80 backdrop-blur-sm rounded-[4rem] flex flex-col items-center justify-center p-8 text-center border-4 border-bakery-pink shadow-[12px_12px_0_#4C0519]">
                  <AlertTriangle className="w-16 h-16 text-bakery-yellow mb-6 animate-pulse" />
                  <h3 className="text-3xl font-black text-white uppercase mb-4 leading-none">Limit <span className="text-bakery-pink italic">Reached!</span></h3>
                  <p className="text-stone-300 font-bold italic text-sm mb-8">
                    "You've had your fill of luck today! Come back tomorrow for fresh surprises."
                  </p>
                  <button 
                    onClick={() => window.location.href = '/#catalog'}
                    className="btn-retro py-4 w-full text-sm"
                  >
                    EXPLORE CAKES
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Selection & Results */}
          <div className="space-y-12">
            {!hasPlayed || isSpinning ? (
              <div className="space-y-10">
                {/* Step 1: Select Tiers / Credits */}
                <div className="space-y-6">
                  <h3 className="text-3xl font-black flex items-center gap-3">
                    <Sparkles className="text-bakery-pink h-8 w-8" />
                    {remainingInSession > 0 ? '1. Session Progress' : '1. Choose Pack'}
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {remainingInSession > 0 ? (
                      <div
                        className={`text-left p-6 rounded-[2.5rem] border-4 bg-bakery-pink border-bakery-dark shadow-[8px_8px_0_#4C0519] translate-y-[-4px] relative overflow-hidden`}
                      >
                         <div className="flex justify-between items-center relative z-10">
                            <div>
                               <h4 className="text-xl font-black uppercase tracking-tighter text-white">
                                 {remainingInSession} Scoop{remainingInSession > 1 ? 's' : ''} Left In Pack
                               </h4>
                               <p className="font-bold italic text-sm text-white/80">
                                 "Finish your {currentTier.label} journey!"
                               </p>
                            </div>
                            <div className="text-right">
                               <span className="block text-2xl font-black text-white italic">₹{unitPrice}</span>
                               <span className="text-[10px] font-black uppercase text-bakery-yellow">
                                 Current Session
                               </span>
                            </div>
                          </div>
                      </div>
                    ) : (
                      PRICING_TIERS.map((tier) => {
                        const isExceeding = dailyScoops + tier.scoops > 3;
                        
                        return (
                          <button
                            key={tier.id}
                            disabled={paymentStatus !== 'idle' || isExceeding || remainingInSession > 0}
                            onClick={() => setSelectedTier(tier.id)}
                            className={`text-left p-6 rounded-[2.5rem] border-4 transition-all relative overflow-hidden ${
                              selectedTier === tier.id 
                                ? 'bg-bakery-pink border-bakery-dark shadow-[8px_8px_0_#4C0519] translate-y-[-4px]' 
                                : isExceeding 
                                  ? 'bg-stone-100 border-stone-200 cursor-not-allowed opacity-40 grayscale'
                                  : 'bg-stone-50 border-stone-100 hover:border-bakery-pink opacity-80'
                            }`}
                          >
                            <div className="flex justify-between items-center relative z-10">
                              <div>
                                 <h4 className={`text-xl font-black uppercase tracking-tighter ${selectedTier === tier.id ? 'text-white' : 'text-bakery-dark'}`}>
                                   {tier.label}
                                   {isExceeding && " (LIMIT EXCEEDED)"}
                                 </h4>
                                 <p className={`font-bold italic text-sm ${selectedTier === tier.id ? 'text-white/80' : 'text-stone-500'}`}>
                                   {tier.description}
                                 </p>
                                 <div className="flex flex-wrap gap-1 mt-2">
                                   {tier.features.map((f, idx) => (
                                     <span key={idx} className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full border ${selectedTier === tier.id ? 'bg-white/10 border-white/20 text-white' : 'bg-bakery-dark/5 border-bakery-dark/10 text-bakery-dark/60'}`}>
                                       {f}
                                     </span>
                                   ))}
                                 </div>
                              </div>
                              <div className="text-right">
                                 <span className={`block text-2xl font-black ${selectedTier === tier.id ? 'text-white' : 'text-bakery-dark'}`}>₹{tier.price}</span>
                                 <span className={`text-[10px] font-black uppercase ${selectedTier === tier.id ? 'text-bakery-yellow' : 'text-bakery-pink'}`}>
                                   {tier.scoops} Daily Slots
                                 </span>
                              </div>
                            </div>
                            {tier.popular && !isExceeding && (
                              <div className="absolute top-0 right-0 bg-bakery-yellow border-l-4 border-b-4 border-bakery-dark px-4 py-1 font-black text-[10px] uppercase tracking-widest z-20">
                                Best Value
                              </div>
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Step 2: Video Upgrade */}
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <h3 className="text-3xl font-black flex items-center gap-3">
                        <Video className="text-bakery-mint h-8 w-8" />
                        2. {paymentStatus === 'paid' ? 'Reveal Mode' : 'Optional Reveal'}
                      </h3>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {VIDEO_UPGRADES.map(v => {
                        const isLocked = remainingInSession > 0;
                        return (
                          <button
                            key={v.id}
                            disabled={paymentStatus !== 'idle'}
                            onClick={() => {
                              if (isLocked) {
                                alert("Video experience is locked for this scoop session.");
                                return;
                              }
                              setSelectedVideo(v.id);
                            }}
                            className={`p-4 rounded-3xl border-4 text-center transition-all relative ${
                              selectedVideo === v.id
                                ? 'bg-white border-bakery-dark shadow-[4px_4px_0_#4C0519]'
                                : 'bg-stone-50 border-stone-100 hover:border-bakery-mint opacity-70'
                            }`}
                          >
                            <span className="block font-black text-[10px] uppercase mb-1">{v.label}</span>
                            <span className="block text-lg font-black">
                              {v.price > 0 ? `+₹${v.price}` : 'Free'}
                            </span>
                            <div className="flex flex-col gap-1 mt-2">
                               {v.features.map((f, idx) => (
                                 <span key={idx} className="text-[7px] font-black uppercase opacity-60 leading-tight">
                                   • {f}
                                 </span>
                               ))}
                            </div>
                            {isLocked && selectedVideo !== v.id && (
                              <div className="absolute inset-0 bg-white/40 flex items-center justify-center backdrop-blur-[1px] rounded-[1.5rem]">
                                <CreditCard className="w-4 h-4 text-stone-300" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                   </div>
                </div>

                 {/* Step 3: Payment / Activation */}
                <div className="bg-bakery-dark rounded-[3rem] p-10 text-white shadow-[10px_10px_0_#4ADE80]">
                   <div className="flex justify-between items-end mb-8">
                      <div>
                         <span className="text-stone-400 font-black uppercase text-[10px] tracking-widest block mb-2">
                           {paymentStatus === 'paid' ? 'Current Spin' : `Checkout Amount (${remainingInSession > 0 ? 'Next' : 'Selected'} Scoop)`}
                         </span>
                         <h4 className="text-5xl font-black">{paymentStatus === 'paid' ? 'PAID' : `₹${totalPrice}`}</h4>
                      </div>
                      <div className="text-right">
                         <div className="flex items-center gap-1 text-[10px] font-black text-bakery-mint uppercase tracking-widest mb-1">
                            <Check className="w-3 h-3" /> {paymentStatus === 'paid' ? 'Transaction Success' : 'Secure UPI'}
                         </div>
                         <p className="text-xs text-stone-400">{paymentStatus === 'paid' ? 'Authorized to Spin' : 'Verified Paytm / Cards'}</p>
                      </div>
                   </div>

                   {availableSpins > 0 ? (
                     <button 
                       onClick={() => {
                        setIsActivatedForSpin(true);
                        confetti({ particleCount: 30, spread: 40, origin: { x: 0.7, y: 0.5 } });
                       }}
                       disabled={isActivatedForSpin}
                       className={`w-full py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3 ${
                         isActivatedForSpin 
                           ? 'bg-stone-700 text-stone-300 cursor-not-allowed opacity-50' 
                           : 'bg-bakery-mint text-bakery-dark shadow-[0_6px_0_#4ADE80]'
                       }`}
                     >
                       {isActivatedForSpin ? <Check /> : <Plus />}
                       {isActivatedForSpin ? 'READY TO PULL' : `UNLOCK SCOOP #${dailyScoops + 1}`}
                     </button>
                   ) : paymentStatus === 'idle' ? (
                     <button 
                       onClick={handlePayment}
                       className="w-full bg-bakery-pink hover:bg-white hover:text-bakery-dark text-white py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3 active:scale-95 shadow-[0_6px_0_#9F1239] hover:shadow-none"
                     >
                       <CreditCard className="w-6 h-6" />
                       {remainingInSession > 0 ? 'PAY FOR NEXT SCOOP' : 'PAY NOW TO SPIN'}
                     </button>
                   ) : (
                     <div className="w-full bg-bakery-yellow text-bakery-dark py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-6 h-6 border-4 border-bakery-dark border-t-transparent rounded-full" />
                        PROCESSING...
                     </div>
                   )}
                   
                   <p className="text-[9px] text-stone-500 font-bold text-center mt-6 uppercase tracking-widest">
                     No Refund on Mystery Scoops • Non-Transferable
                   </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-black">Your Lucky Haul!</h3>
                  <span className="bg-bakery-yellow px-4 py-1 rounded-full text-[10px] font-black border-2 border-bakery-dark">
                    {result.length} PRIZES UNLOCKED
                  </span>
                </div>
                
                <div className="grid grid-cols-1 gap-4 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
                  {result.map((offer, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white border-4 border-bakery-dark p-6 rounded-[2.5rem] flex items-center gap-6 shadow-[6px_6px_0_#4C0519]"
                    >
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 border-bakery-dark shadow-[4px_4px_0_#000] rotate-3 ${['bg-bakery-pink', 'bg-bakery-mint', 'bg-bakery-yellow'][idx % 3]}`}>
                        <Sparkles className="w-8 h-8 text-white stroke-[3px]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-black uppercase tracking-tighter">{offer.name}</h4>
                        <p className="text-stone-400 font-bold italic text-sm">{offer.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-bakery-mint drop-shadow-[1px_1px_0_#000]">{offer.value}</div>
                        <span className="text-[10px] font-black uppercase opacity-40">Ticket #{idx+1042}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-bakery-mint/20 border-2 border-bakery-mint border-dashed p-6 rounded-[2rem] flex items-start gap-4">
                  <Info className="w-5 h-5 text-bakery-mint shrink-0 mt-1" />
                  <p className="text-xs text-stone-600 font-bold leading-relaxed">
                    <strong>PRO TIP:</strong> Most users choose 3 scoops for better rewards. You've earned enough points to unlock a 10% bonus on your next meal!
                  </p>
                </div>

                <div className="bg-bakery-mint border-4 border-bakery-dark p-6 rounded-[2rem] flex items-center gap-4 shadow-[4px_4px_0_#000]">
                  <div className="bg-white p-2 rounded-xl">
                    <Check className="w-6 h-6 text-bakery-mint" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase">Rewards Added Automatically!</h4>
                    <p className="text-[10px] font-bold opacity-70">Check your cart for the "Mystery Bundle" at checkout.</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <div className="flex-1 flex flex-col gap-4">
                    {availableSpins > 0 ? (
                      <button 
                        onClick={() => { setHasPlayed(false); setScoopedBall(0); }}
                        className="btn-retro flex-1 flex items-center justify-center gap-2 py-4 bg-bakery-mint text-bakery-dark animate-pulse shadow-[6px_6px_0_#4C0519]"
                      >
                        PULL LEVER <RotateCcw className="w-5 h-5" />
                      </button>
                    ) : remainingInSession > 0 ? (
                      <button 
                         onClick={() => { 
                           setHasPlayed(false); 
                           setScoopedBall(0); 
                           setPaymentStatus('idle');
                         }}
                         className="btn-retro flex-1 flex items-center justify-center gap-2 py-4 bg-bakery-yellow text-bakery-dark shadow-[6px_6px_0_#4C0519]"
                      >
                        PROCEED TO PAY FOR NEXT SCOOP ({remainingInSession} LEFT) <ArrowRight className="w-5 h-5" />
                      </button>
                    ) : (
                      <div className="flex flex-col gap-4 flex-1">
                        <button 
                          onClick={() => {
                            navigate('/cart');
                          }}
                          className="btn-retro flex-1 flex items-center justify-center gap-2 py-4 shadow-[6px_6px_0_#4ade80]"
                        >
                          OPEN MY BOX / CART <ArrowRight className="w-5 h-5" />
                        </button>
                        
                        <button 
                          onClick={() => {
                            if (dailyScoops >= 3) {
                              alert("Daily limit reached! See you tomorrow.");
                              return;
                            }
                            setHasPlayed(false);
                            setScoopedBall(0);
                            setPaymentStatus('idle');
                            setRemainingInSession(0);
                            setResult([]);
                          }}
                          disabled={dailyScoops >= 3}
                          className="w-full bg-stone-100 text-stone-500 font-black py-3 rounded-3xl border-2 border-stone-200 transition-all hover:bg-stone-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {dailyScoops >= 3 ? 'DAILY LIMIT REACHED' : 'START NEW MULTI-SCOOP PACK'}
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => navigate('/')}
                    className="sm:w-48 h-fit bg-white text-bakery-dark font-black py-4 rounded-3xl transition-all border-4 border-bakery-dark shadow-[6px_6px_0_#000] hover:translate-y-[-4px] flex items-center justify-center gap-2"
                  >
                    <Home className="w-5 h-5" /> BACK TO HOME
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Features Legend */}
        <div className="mt-32 border-t-4 border-stone-100 pt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
           <div className="text-center group">
              <div className="w-20 h-20 bg-bakery-pink rounded-[2rem] border-4 border-bakery-dark flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform shadow-[6px_6px_0_#4C0519]">
                 <Check className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-2xl mb-2 italic">Pure ROI.</h4>
              <p className="text-stone-500 font-medium">Target cost per scoop: ₹60-₹80. We maximize the treats while keeping it sweet for your wallet.</p>
           </div>
           <div className="text-center group">
              <div className="w-20 h-20 bg-bakery-yellow rounded-[2rem] border-4 border-bakery-dark flex items-center justify-center mx-auto mb-6 transform group-hover:-rotate-12 transition-transform shadow-[6px_6px_0_#4C0519]">
                 <Sparkles className="w-10 h-10 text-bakery-dark" />
              </div>
              <h4 className="text-2xl mb-2 italic">Premium Drops.</h4>
              <p className="text-stone-500 font-medium">3-scoop bundles guarantee at least 1 premium reward like a full dessert or free upgrade.</p>
           </div>
           <div className="text-center group">
              <div className="w-20 h-20 bg-bakery-mint rounded-[2rem] border-4 border-bakery-dark flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform shadow-[6px_6px_0_#4C0519]">
                 <Video className="text-bakery-dark h-10 w-10" />
              </div>
              <h4 className="text-2xl mb-2 italic">Video Flex.</h4>
              <p className="text-stone-500 font-medium">Upgrade to get your scoop revealed on video and get featured on our IG Community!</p>
           </div>
        </div>

      </div>
    </div>
  );
}
