import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronDown, MessageCircle, HelpCircle } from 'lucide-react';

const REVIEWS = [
  { name: "Priya Sharma", location: "Mumbai", text: "Truly the best chocolate cake I've ever had. My daughter's birthday was a hit! The delivery was right on time.", rating: 5 },
  { name: "Rahul Verma", location: "Delhi", text: "The mystery scoop is so addictive. I got a bento cake upgrade and it was delicious. Highly recommended!", rating: 5 },
  { name: "Ananya Iyer", location: "Bangalore", text: "Love the retro vibe of the website. The weekly combos are super profitable if you're ordering for a party.", rating: 5 },
  { name: "Arjun Mehta", location: "Ahmedabad", text: "The workshop taught me so much. Now I bake my own breads at home thanks to The Cake Stop!", rating: 4 }
];

const FAQS = [
  { q: "How early should I book a custom cake?", a: "For custom celebration cakes, we recommend booking at least 48-72 hours in advance to ensure we have all your favorite ingredients ready!" },
  { q: "Do you deliver all over the city?", a: "Yes! We deliver across the main city area within a 15km radius. Delivery charges vary by distance." },
  { q: "Are your cakes eggless?", a: "Most of our cakes have eggless versions! Just select the 'Eggless' option on the product page or mention it in your custom order." },
  { q: "How do I use my Scoops rewards?", a: "After winning, your rewards are linked to your mobile number. Simply apply the code provided at checkout!" }
];

export const TrustSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-24 bg-bakery-cream">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Reviews */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-bakery-pink text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
              <MessageCircle className="w-3 h-3" />
              VOICES FROM THE STOP
            </div>
            <h2 className="text-5xl md:text-6xl text-bakery-dark">What our <span className="italic text-bakery-pink">Sweet Fam</span> says.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border-4 border-bakery-dark p-8 rounded-[2.5rem] shadow-[6px_6px_0_#4C0519] flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-bakery-yellow text-bakery-yellow" />
                    ))}
                  </div>
                  <p className="text-stone-600 font-bold italic leading-relaxed mb-6">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-3 border-t-2 border-stone-100 pt-4">
                  <div className="w-10 h-10 bg-bakery-yellow rounded-full border-2 border-bakery-dark flex items-center justify-center font-black text-xs">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-black text-sm">{review.name}</h4>
                    <span className="text-[10px] text-stone-400 font-bold uppercase">{review.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-bakery-mint text-bakery-dark px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
              <HelpCircle className="w-3 h-3" />
              QUESTIONS?
            </div>
            <h2 className="text-4xl md:text-5xl">Hungry for <span className="italic text-bakery-mint">Answers?</span></h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="border-4 border-bakery-dark rounded-[2rem] bg-white overflow-hidden shadow-[4px_4px_0_#4C0519]">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-black text-bakery-dark tracking-tight">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-stone-500 font-bold italic border-t-2 border-stone-50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
