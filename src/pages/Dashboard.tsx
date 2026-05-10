import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, MapPin, History, Package, ChevronRight, Settings, Box, Plus } from 'lucide-react';
import { ORDERS } from '../constants';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Active Orders');

  const renderContent = () => {
    switch (activeTab) {
      case 'Active Orders':
        return (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-bakery-mint rounded-2xl border-2 border-bakery-dark flex items-center justify-center shadow-[4px_4px_0_#4C0519]">
                <Box className="w-6 h-6 text-bakery-dark" />
              </div>
              <h3 className="text-3xl">Track <span className="text-bakery-pink italic">Active Bags.</span></h3>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {ORDERS.filter(o => o.status !== 'Delivered').map(order => (
                <motion.div 
                  key={order.id}
                  whileHover={{ x: 10 }}
                  className="bg-white border-4 border-bakery-dark rounded-[3rem] p-8 shadow-[8px_8px_0_#FDE68A] group relative overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                     <div className="space-y-2">
                        <div className="flex items-center gap-3">
                           <span className="font-black text-xl">#{order.id}</span>
                           <span className="bg-bakery-mint text-bakery-dark px-3 py-1 rounded-lg text-[10px] font-black uppercase border-2 border-bakery-dark">
                             {order.status}
                           </span>
                        </div>
                        <p className="text-stone-400 font-bold italic text-sm">{order.items.join(', ')}</p>
                     </div>
                     <div className="flex items-center gap-8">
                        <div className="text-right">
                           <span className="block text-stone-400 text-[10px] uppercase font-black">Estimated At</span>
                           <span className="font-black text-bakery-dark">{order.estimatedDelivery}</span>
                        </div>
                        <button className="w-12 h-12 bg-bakery-dark text-white rounded-2xl flex items-center justify-center group-hover:bg-bakery-pink transition-colors">
                           <ChevronRight className="w-6 h-6" />
                        </button>
                     </div>
                  </div>
                  <div className="absolute top-0 bottom-0 left-0 w-2 bg-bakery-mint" />
                </motion.div>
              ))}
            </div>
          </section>
        );
      case 'Order History':
        return (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-bakery-pink rounded-2xl border-2 border-bakery-dark flex items-center justify-center shadow-[4px_4px_0_#4C0519]">
                <History className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-black">Past <span className="italic underline decoration-bakery-yellow decoration-4">Cravings.</span></h3>
            </div>
            <div className="bg-white border-4 border-bakery-dark rounded-[3rem] p-12 text-center shadow-[8px_8px_0_#4C0519]">
               <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-400">
                  <ShoppingBag className="w-10 h-10" />
               </div>
               <h4 className="text-2xl mb-2 italic underline decoration-bakery-pink decoration-2">No history yet!</h4>
               <p className="text-stone-400 font-bold italic mb-8">Your sweet journey starts with your first bite.</p>
               <a href="/#catalog" className="btn-retro">ORDER A CAKE</a>
            </div>
          </section>
        );
      case 'Saved Addresses':
        return (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-bakery-yellow rounded-2xl border-2 border-bakery-dark flex items-center justify-center shadow-[4px_4px_0_#4C0519]">
                <MapPin className="w-6 h-6 text-bakery-dark" />
              </div>
              <h3 className="text-3xl">Saved <span className="text-bakery-mint italic">Destinations.</span></h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-stone-50 border-4 border-dashed border-stone-200 p-8 rounded-[3rem] flex flex-col items-center justify-center text-center group hover:border-bakery-pink transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-stone-200 mb-4 group-hover:scale-110 transition-transform">
                  <Plus className="w-6 h-6 text-stone-400" />
                </div>
                <span className="font-black text-xs uppercase tracking-widest text-stone-400">Add New Address</span>
              </div>
              <div className="bg-white border-4 border-bakery-dark p-8 rounded-[3rem] shadow-[6px_6px_0_#4C0519] relative">
                <h4 className="font-black mb-2 uppercase tracking-tighter text-xl">Home Hive</h4>
                <p className="text-stone-500 font-bold italic leading-relaxed">42 Flour St, Garden District, <br /> Bake City, 90210</p>
                <div className="absolute top-8 right-8 w-4 h-4 rounded-full bg-bakery-mint border-2 border-bakery-dark shadow-[2px_2px_0_#4C0519]" />
              </div>
            </div>
          </section>
        );
      case 'Account Settings':
        return (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-bakery-dark rounded-2xl border-2 border-bakery-dark flex items-center justify-center shadow-[4px_4px_0_#F43F5E]">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl">Profile <span className="text-bakery-pink">Vitals.</span></h3>
            </div>
            <div className="bg-white border-4 border-bakery-dark rounded-[3rem] p-8 shadow-[8px_8px_0_#4C0519] space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-xs font-black uppercase tracking-widest text-stone-400 ml-4">Full Name</label>
                     <input type="text" defaultValue="Aditi Kayathwal" className="w-full bg-stone-50 border-2 border-bakery-dark rounded-2xl p-4 font-bold outline-none focus:bg-white" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-black uppercase tracking-widest text-stone-400 ml-4">Sweet Email</label>
                     <input type="email" defaultValue="aditi@example.com" className="w-full bg-stone-50 border-2 border-bakery-dark rounded-2xl p-4 font-bold outline-none focus:bg-white" />
                  </div>
               </div>
               <button className="btn-retro w-full md:w-auto px-12">SAVE CHANGES</button>
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-bakery-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          
          {/* Sidebar */}
          <div className="w-full md:w-80 space-y-6">
            <div className="bg-white border-4 border-bakery-dark rounded-[3rem] p-8 shadow-[8px_8px_0_#4C0519] text-center">
               <div className="w-24 h-24 bg-bakery-yellow rounded-full border-4 border-bakery-dark mx-auto mb-6 flex items-center justify-center text-4xl font-black">
                 A
               </div>
               <h2 className="text-2xl mb-1">Baking Master Aditi</h2>
               <p className="text-stone-400 font-bold italic text-sm mb-6">Member since May 2026</p>
               <button className="w-full py-3 bg-stone-100 rounded-2xl border-2 border-bakery-dark font-black text-xs hover:bg-bakery-pink hover:text-white transition-all">
                 LOGOUT
               </button>
            </div>

            <nav className="bg-white border-4 border-bakery-dark rounded-[3rem] overflow-hidden shadow-[8px_8px_0_#4ADE80]">
              {[
                { label: 'Active Orders', icon: Package, count: 2 },
                { label: 'Order History', icon: History },
                { label: 'Saved Addresses', icon: MapPin },
                { label: 'Account Settings', icon: Settings }
              ].map((item, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTab(item.label)}
                  className={`w-full flex items-center justify-between p-6 hover:bg-bakery-cream transition-colors border-b-2 border-stone-100 last:border-0 ${activeTab === item.label ? 'bg-bakery-cream' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon className={`w-5 h-5 ${activeTab === item.label ? 'text-bakery-pink' : 'text-stone-400'}`} />
                    <span className={`font-black text-sm uppercase tracking-widest ${activeTab === item.label ? 'text-bakery-dark' : 'text-stone-500'}`}>{item.label}</span>
                  </div>
                  {item.count && (
                    <span className="bg-bakery-pink text-white w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black border-2 border-bakery-dark">
                      {item.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>

        </div>
      </div>
    </div>
  );
}

const PlusIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
