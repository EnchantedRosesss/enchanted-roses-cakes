import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Cake as CakeIcon, Send, CheckCircle2, ChevronRight, Info } from 'lucide-react';

export default function CustomOrders() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    flavor: 'Chocolate',
    size: '1kg',
    deliveryType: 'pickup',
    distance: 0,
    date: '',
    time: '',
    notes: ''
  });
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (formData.deliveryType === 'pickup') {
      setDeliveryCharge(0);
    } else {
      let charge = 50; // Base charge for up to 2km
      if (formData.distance > 2) {
        const extraKm = formData.distance - 2;
        charge += extraKm * 40; // ₹30-50 per km (using 40 as average)
      }
      setDeliveryCharge(charge);
    }
  }, [formData.deliveryType, formData.distance]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, would send to backend
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-32 px-6 flex items-center justify-center bg-bakery-cream">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white border-4 border-bakery-dark p-12 rounded-[3rem] shadow-[12px_12px_0px_#4ADE80] text-center"
        >
          <div className="w-20 h-20 bg-bakery-mint rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-bakery-dark shadow-[4px_4px_0_#4C0519]">
            <CheckCircle2 className="w-10 h-10 text-bakery-dark" />
          </div>
          <h2 className="text-4xl mb-4">Request Sent!</h2>
          <p className="text-stone-500 font-bold mb-8">
            We've received your custom cake request. Our master baker will call you within 2 hours to finalize details.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="btn-retro w-full"
          >
            BACK TO HOME
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div className="space-y-12">
            <div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="inline-flex items-center gap-2 bg-bakery-dark text-white px-5 py-2 rounded-2xl mb-6 border-2 border-white shadow-[4px_4px_0px_#F43F5E]"
              >
                <CakeIcon className="w-4 h-4 text-bakery-yellow" />
                <span className="text-[10px] uppercase tracking-widest font-black">Bespoke Creations</span>
              </motion.div>
              <h1 className="text-6xl md:text-8xl text-bakery-dark leading-[0.95] mb-8">
                Dream it. <br />
                <span className="text-bakery-pink italic">Bake it.</span>
              </h1>
              <p className="text-xl text-stone-600 font-bold italic max-w-md">
                From wedding tiers to quirky birthday themes—we bring your sweetest visions to life.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl underline decoration-bakery-mint decoration-4 underline-offset-8">Delivery Rules</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border-2 border-bakery-dark shadow-[4px_4px_0_#4C0519]">
                  <div className="w-12 h-12 bg-bakery-mint/20 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-bakery-mint" />
                  </div>
                  <div>
                    <h4 className="font-black">Free Pickup</h4>
                    <p className="text-sm text-stone-500 font-bold italic">Collect from our home studio</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border-2 border-bakery-dark shadow-[4px_4px_0_#4C0519]">
                  <div className="w-12 h-12 bg-bakery-pink/20 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-bakery-pink" />
                  </div>
                  <div>
                    <h4 className="font-black">₹50 Flat Delivery</h4>
                    <p className="text-sm text-stone-500 font-bold italic">For delivery within a 2km radius</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border-2 border-bakery-dark shadow-[4px_4px_0_#4C0519]">
                  <div className="w-12 h-12 bg-bakery-yellow/20 rounded-full flex items-center justify-center shrink-0">
                    <Info className="w-6 h-6 text-bakery-dark" />
                  </div>
                  <div>
                    <h4 className="font-black">Long Distance</h4>
                    <p className="text-sm text-stone-500 font-bold italic">₹30-50 per extra km beyond 2km</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white border-4 border-bakery-dark rounded-[3rem] p-10 md:p-16 shadow-[16px_16px_0px_#4C0519]">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-stone-400">Your Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Aditi..." 
                    className="w-full bg-stone-50 border-x-0 border-t-0 border-b-4 border-bakery-dark py-4 px-2 focus:bg-bakery-cream focus:ring-0 outline-none transition-all font-bold text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-stone-400">Phone</label>
                  <input 
                    required
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91..." 
                    className="w-full bg-stone-50 border-x-0 border-t-0 border-b-4 border-bakery-dark py-4 px-2 focus:bg-bakery-cream focus:ring-0 outline-none transition-all font-bold text-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-stone-400">Base Flavor</label>
                  <select 
                    value={formData.flavor}
                    onChange={(e) => setFormData({...formData, flavor: e.target.value})}
                    className="w-full bg-stone-50 border-x-0 border-t-0 border-b-4 border-bakery-dark py-4 px-2 focus:bg-bakery-cream focus:ring-0 outline-none transition-all font-bold text-lg cursor-pointer"
                  >
                    <option>Chocolate</option>
                    <option>Vanilla</option>
                    <option>Red Velvet</option>
                    <option>Fruit Special</option>
                    <option>Belgian Truffle</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-stone-400">Cake Size</label>
                  <select 
                    value={formData.size}
                    onChange={(e) => setFormData({...formData, size: e.target.value})}
                    className="w-full bg-stone-50 border-x-0 border-t-0 border-b-4 border-bakery-dark py-4 px-2 focus:bg-bakery-cream focus:ring-0 outline-none transition-all font-bold text-lg cursor-pointer"
                  >
                    <option>0.5kg (Mini)</option>
                    <option>1kg (Standard)</option>
                    <option>2kg (Large)</option>
                    <option>Tiered (Custom)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-black uppercase tracking-widest text-stone-400">Collection Method</label>
                 <div className="flex gap-4">
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, deliveryType: 'pickup'})}
                      className={`flex-1 py-4 rounded-2xl border-2 border-bakery-dark font-black transition-all ${formData.deliveryType === 'pickup' ? 'bg-bakery-yellow shadow-[4px_4px_0_#4C0519]' : 'bg-white opacity-50'}`}
                    >
                      PICKUP
                    </button>
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, deliveryType: 'delivery'})}
                      className={`flex-1 py-4 rounded-2xl border-2 border-bakery-dark font-black transition-all ${formData.deliveryType === 'delivery' ? 'bg-bakery-mint shadow-[4px_4px_0_#4C0519]' : 'bg-white opacity-50'}`}
                    >
                      DELIVERY
                    </button>
                 </div>
              </div>

              {formData.deliveryType === 'delivery' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-2"
                >
                  <label className="text-xs font-black uppercase tracking-widest text-stone-400">Distance (Approx KM)</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="15" 
                    step="1"
                    value={formData.distance}
                    onChange={(e) => setFormData({...formData, distance: parseInt(e.target.value)})}
                    className="w-full accent-bakery-pink h-2 bg-stone-100 rounded-lg"
                  />
                  <div className="flex justify-between font-black text-xs">
                    <span>{formData.distance} KM</span>
                    <span className="text-bakery-pink">Est Charity: ₹{deliveryCharge}</span>
                  </div>
                </motion.div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-stone-400">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-bakery-dark" />
                    <input 
                      required
                      type="date" 
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-stone-50 border-x-0 border-t-0 border-b-4 border-bakery-dark py-4 pl-8 pr-2 focus:bg-bakery-cream focus:ring-0 outline-none transition-all font-bold"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-stone-400">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-bakery-dark" />
                    <input 
                      required
                      type="time" 
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                      className="w-full bg-stone-50 border-x-0 border-t-0 border-b-4 border-bakery-dark py-4 pl-8 pr-2 focus:bg-bakery-cream focus:ring-0 outline-none transition-all font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-stone-400">Theme/Notes</label>
                <textarea 
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Tell us about your dream design..." 
                  className="w-full bg-stone-50 border-4 border-bakery-dark rounded-[2rem] p-6 focus:bg-bakery-cream focus:ring-0 outline-none transition-all font-bold text-sm"
                />
              </div>

              <button type="submit" className="w-full btn-retro py-6 text-xl flex items-center justify-center gap-4">
                <span>SUBMIT REQUEST</span>
                <Send className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
