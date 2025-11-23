import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants';

export const Gallery = () => (
  <section id="gallery" className="py-24 bg-white">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary text-center mb-12">Galerie Foto</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {IMAGES.map((src, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-md cursor-pointer"
          >
            <img 
              src={src} 
              alt={`Galerie Balta Mata ${i+1}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="text-white font-bold border border-white px-4 py-2 rounded-full backdrop-blur-sm">
                Vezi mai mare
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);