import React from 'react';
import { motion } from 'framer-motion';
import { FishIcon } from './FishIcon';
import { FISH_TYPES } from '../constants';

export const About = () => (
  <section id="about" className="py-24 bg-white">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:w-1/2"
        >
          <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-primary uppercase bg-primary-100 rounded-full">
            Zonă de Dezvoltare Durabilă
          </div>
          <h2 className="text-primary font-heading font-bold text-3xl md:text-4xl mb-6">
            O oază de liniște în Lunca Prutului
          </h2>
          <p className="text-stone-600 text-lg mb-6 leading-relaxed">
            Complexul Mața Rădeanu este situat la confluența râului Prut cu pârâul Elan și reprezintă una dintre cele mai importante zone umede din regiune. Amenajată pe locul unor foste bălți naturale, locația îmbină piscicultura tradițională cu protecția biodiversității.
          </p>
          <p className="text-stone-600 text-lg mb-8 leading-relaxed">
            Împărțită în două bazine principale — Mața (nord) și Rădeanu (sud) — balta oferă condiții excelente pentru pescuitul sportiv, fiind în același timp un habitat vital pentru mii de păsări sălbatice.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {FISH_TYPES.map((fish, i) => (
              <div key={i} className="bg-stone-50 p-4 rounded-xl border border-stone-100 hover:shadow-md transition-shadow">
                <div className="mb-2">
                  <FishIcon type={fish.iconType} />
                </div>
                <h4 className="font-bold text-primary text-lg">{fish.name}</h4>
                <p className="text-sm text-stone-500">{fish.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:w-1/2 relative"
        >
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-xl"></div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-xl"></div>
          <img 
            src="https://images.unsplash.com/photo-1499334507295-1545b5563f0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Peisaj Balta Mața" 
            className="rounded-2xl shadow-2xl relative z-10 w-full"
          />
        </motion.div>
      </div>
    </div>
  </section>
);