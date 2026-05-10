/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Play, Youtube, ExternalLink } from 'lucide-react';
import { VIDEOS } from '../constants';
import { motion } from 'motion/react';

export const VideoSection: React.FC = () => {
  return (
    <section id="recipes" className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center gap-16 mb-20">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4 text-bakery-pink">
             <Youtube className="w-8 h-8" />
             <span className="text-xs uppercase tracking-[0.3em] font-black">Watch & Learn</span>
          </div>
          <h2 className="text-5xl md:text-8xl mb-8 leading-tight text-bakery-dark">Bakery Secrets <br /> <span className="italic text-bakery-pink underline decoration-bakery-yellow decoration-8">On Camera.</span></h2>
          <p className="text-stone-600 text-xl mb-10 leading-relaxed font-semibold">
            Baking should be high energy! Tune into our YouTube series where we reveal the techniques behind our most popular treats.
          </p>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center gap-3 text-lg">
            Visit Our YouTube <ExternalLink className="w-5 h-5" />
          </a>
        </div>
        
        <div className="flex-1 grid grid-cols-1 gap-6 w-full">
          {VIDEOS.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative h-48 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-bakery-dark"
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-bakery-dark/40 flex items-center justify-between px-8" />
              <div className="absolute inset-0 flex items-center justify-between px-8">
                <div className="z-10">
                  <h3 className="text-white text-2xl mb-1">{video.title}</h3>
                  <span className="text-bakery-yellow text-xs uppercase tracking-widest font-black">Tutorial Video</span>
                </div>
                <div className="w-14 h-14 bg-bakery-pink rounded-2xl flex items-center justify-center text-white shadow-[4px_4px_0_#4C0519] group-hover:scale-110 transition-all duration-300">
                  <Play className="w-6 h-6 fill-white" />
                </div>
              </div>
              <a href={video.url} target="_blank" rel="noreferrer" className="absolute inset-0 z-20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
