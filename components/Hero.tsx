import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => (
  <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
        alt="Lake Background" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-primary/50" />
    </div>

    <div className="relative z-10 container mx-auto px-6 text-center text-white pt-20">
      <motion.span 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="inline-block py-1 px-3 rounded-full bg-accent/80 backdrop-blur-sm text-sm font-bold tracking-widest uppercase mb-6"
      >
        Liniște • Natură • Pescuit
      </motion.span>
      
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight drop-shadow-2xl"
      >
        Balta de Pescuit <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white">Mața Rădeanu</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg md:text-2xl mb-10 font-light text-stone-200 max-w-2xl mx-auto leading-relaxed"
      >
        Descoperă plăcerea pescuitului sportiv în inima naturii. <br className="hidden md:block" /> 
        Capturi memorabile și relaxare totală.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col md:flex-row gap-4 justify-center items-center"
      >
        <button 
          onClick={onOpenModal}
          className="px-8 py-4 bg-accent hover:bg-orange-600 text-white font-bold rounded-full shadow-[0_0_20px_rgba(230,126,34,0.4)] transition-all transform hover:scale-105 flex items-center gap-2"
        >
          <Ticket className="w-5 h-5" /> Cumpără Bilet - 100 RON
        </button>
        <a 
          href="#rules" 
          className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold rounded-full transition-all transform hover:scale-105"
        >
          Vezi Regulamentul
        </a>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 10, 0] }}
      transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
    >
      <ChevronDown size={32} />
    </motion.div>
  </section>
);