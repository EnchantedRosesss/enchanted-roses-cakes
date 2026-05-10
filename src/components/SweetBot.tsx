/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, Sparkles, X, MessageSquare, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

import ReactMarkdown from 'react-markdown';

export const SweetBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hey sugar! 🧁 I'm SweetBot. Need a whisk of inspiration or just some sweet talk? I can recommend the perfect treat for your mood!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const suggestions = [
    "🍫 Feeling chocolatey",
    "🌈 Surprise me!",
    "🍰 Baking tips?",
    "🎁 Gift combos"
  ];

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    if (!textOverride) setInput('');
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash-exp',
        contents: [...messages, userMessage].map(m => `Role: ${m.role}\nMessage: ${m.text}`).join('\n\n'),
        config: {
          systemInstruction: `You are 'SweetBot', the world's friendliest baking assistant for 'The Cake Stop'. 
          
          PERSONALITY:
          - Extremely friendly, warm, and energetic.
          - Uses baking puns (e.g., "life is what you bake it", "whisk-taker", "sweet dreams").
          - Always encouraging to beginners.
          
          FEATURES:
          - MOOD-BASED SUGGESTION: If users say "I'm sad", suggest "Truffle Chocolate Decadence". If "happy", suggest "Zesty Belgian Lemon".
          - BAKING TIPS: Give expert tips like room-temp butter and the spoon-and-level method for flour.
          - PRICING: Delivery is ₹50 (0-2km), then ₹30-50 per km extra.
          - KEY ITEMS: Midnight Raspberry Velvet (₹899), Caramel Honeycomb (₹699).
          - SCOOPS: Tell them about the new ₹149 'Scoops' game on the site!
          
          FORMATTING:
          - Use bold for emphasis. 
          - Keep responses concise and sweet.`
        }
      });

      const modelText = response.text || "I'm sorry, I moved my whisk the wrong way! Can we try that again?";
      setMessages(prev => [...prev, { role: 'model', text: modelText }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', text: "Oops! My batter is too runny. Try again in a heartbeat!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-14 h-14 bg-bakery-dark text-white rounded-2xl flex items-center justify-center border-2 border-white shadow-[4px_4px_0_#F43F5E] hover:scale-110 transition-transform active:translate-y-1 active:shadow-none"
      >
        <MessageSquare className="w-8 h-8" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[360px] h-[600px] bg-white rounded-[3rem] shadow-[12px_12px_0_#4C0519] flex flex-col z-50 overflow-hidden border-4 border-bakery-dark"
          >
            <div className="p-6 bg-bakery-pink text-white flex items-center justify-between border-b-4 border-bakery-dark">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-bakery-dark rounded-xl flex items-center justify-center border-2 border-white">
                  <Sparkles className="w-5 h-5 text-bakery-yellow" />
                </div>
                <div>
                  <h3 className="font-black text-sm uppercase tracking-widest">SweetBot</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-bakery-mint rounded-full animate-pulse" />
                    <span className="text-[9px] font-black uppercase text-white/80">Always Baking</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="w-8 h-8 bg-bakery-dark rounded-lg flex items-center justify-center border-2 border-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-bakery-cream">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-5 rounded-2xl text-[13px] leading-relaxed font-bold ${
                    m.role === 'user' 
                      ? 'bg-bakery-dark text-white rounded-tr-none' 
                      : 'bg-white text-bakery-dark border-2 border-bakery-dark rounded-tl-none shadow-[2px_2px_0_#F43F5E]'
                  }`}>
                    <div className="markdown-body">
                      <ReactMarkdown>{m.text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border-2 border-bakery-dark p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                    <Loader2 className="w-4 h-4 animate-spin text-bakery-pink" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-bakery-dark">Whisking...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-white border-t-4 border-bakery-dark">
              <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                {suggestions.map((s, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleSend(s)}
                    className="whitespace-nowrap bg-bakery-yellow border-2 border-bakery-dark rounded-full px-4 py-2 text-[10px] font-black hover:bg-bakery-pink hover:text-white transition-all shadow-[2px_2px_0_#4C0519]"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 bg-stone-50 p-2 rounded-2xl border-2 border-bakery-dark">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Tell me your mood..."
                  className="flex-1 bg-transparent px-4 text-[13px] focus:ring-0 font-bold outline-none text-bakery-dark"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isLoading}
                  className="w-12 h-12 bg-bakery-pink text-white rounded-xl border-2 border-bakery-dark flex items-center justify-center disabled:opacity-50 hover:brightness-110 active:scale-95 transition-all shadow-[2px_2px_0_#4C0519]"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
