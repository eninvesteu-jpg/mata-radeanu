import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface PricingProps {
  onOpenModal: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenModal }) => (
  <section id="pricing" className="py-24 bg-primary text-white relative">
    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
    
    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Tarife și Bilete</h2>
          <p className="text-primary-100 text-lg mb-8">
            Acces simplu și transparent. Plătești biletul de zi și te bucuri de 12 ore de pescuit în condiții excelente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-accent" /> <span>Pescuit 06:00 - 18:00</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-accent" /> <span>Acces Auto</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-accent" /> <span>Relaxare Garantată</span>
            </div>
          </div>
        </div>

        <motion.div 
          whileHover={{ y: -10 }}
          className="bg-white text-stone-800 rounded-3xl p-8 shadow-2xl max-w-md w-full relative"
        >
          <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-4 py-2 rounded-bl-xl rounded-tr-2xl uppercase tracking-wider">
            Recomandat
          </div>
          <h3 className="text-2xl font-bold text-stone-600 mb-2">Partidă de Zi</h3>
          <div className="flex items-baseline mb-6">
            <span className="text-6xl font-extrabold text-primary">100</span>
            <span className="text-xl text-stone-400 ml-2 font-bold">RON</span>
          </div>
          
          <div className="space-y-4 mb-8 border-t border-b border-stone-100 py-6">
            <div className="flex justify-between">
              <span className="text-stone-500">Durată</span>
              <span className="font-bold">12 Ore</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Scule permise</span>
              <span className="font-bold">4 bucăți</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Reținere pește</span>
              <span className="font-bold">Max 5 Kg</span>
            </div>
          </div>

          <button 
            onClick={onOpenModal}
            className="w-full py-4 bg-accent hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-95"
          >
            Rezervă Acum
          </button>
          <p className="text-center text-xs text-stone-400 mt-4">TVA inclus. Plata se face la locație.</p>
        </motion.div>
      </div>
    </div>
  </section>
);