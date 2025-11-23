import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Globe, ArrowRight, Sprout, Bird, Info } from 'lucide-react';

export const Nature = () => (
  <section className="py-16 bg-gradient-to-b from-white to-primary-100/30">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-full mb-4"
        >
          <Sprout className="w-6 h-6" />
        </motion.div>
        <h2 className="text-3xl font-heading font-bold text-primary mb-4">
          Biodiversitate și Natura 2000
        </h2>
        <p className="text-stone-600 max-w-3xl mx-auto text-lg">
          Balta Mața Rădeanu este parte integrantă a <strong>Parcului Natural Lunca Joasă a Prutului Inferior</strong> și a sitului <strong>Natura 2000 (ROSPA0130)</strong>.
        </p>
      </div>

      {/* Ecological Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-secondary text-center"
        >
           <div className="mx-auto w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-3">
             <Bird size={24} />
           </div>
           <h4 className="text-3xl font-bold text-stone-800 mb-1">20.000+</h4>
           <p className="text-sm text-stone-500 uppercase tracking-wide font-semibold">Păsări în Migrație</p>
           <p className="text-xs text-stone-400 mt-2">Loc de popas esențial pe culoarul de migrație al Prutului.</p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-accent text-center"
        >
           <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-3">
             <Leaf size={24} />
           </div>
           <h4 className="text-3xl font-bold text-stone-800 mb-1">605 ha</h4>
           <p className="text-sm text-stone-500 uppercase tracking-wide font-semibold">Suprafață Totală</p>
           <p className="text-xs text-stone-400 mt-2">Include bazinele Mața (Nord) și Rădeanu (Sud).</p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-primary text-center"
        >
           <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3">
             <Info size={24} />
           </div>
           <h4 className="text-xl font-bold text-stone-800 mb-1 mt-2">Specii Protejate</h4>
           <p className="text-xs text-stone-500 mt-2 leading-relaxed">
             Pelicanul comun, Stârcul roșu, Egretă mică, Lebăda de iarnă, Rața roșie.
           </p>
        </motion.div>
      </div>

      {/* External Links */}
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <motion.a 
          href="https://complexvaleni.com/rezervatia-biosferei-unesco-prutul-de-jos"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -5 }}
          className="flex flex-col bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:border-secondary/30 hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-50 p-3 rounded-xl">
              <Globe className="w-6 h-6 text-blue-600" />
            </div>
            <ArrowRight className="w-5 h-5 text-stone-300 group-hover:text-blue-600 transition-colors" />
          </div>
          <h3 className="text-xl font-bold text-stone-800 mb-2 group-hover:text-blue-700 transition-colors">
            Rezervația Biosferei UNESCO
          </h3>
          <p className="text-stone-600 text-sm leading-relaxed mb-4 flex-grow">
            Aflați mai multe despre "Prutul de Jos", rezervație a biosferei recunoscută UNESCO, un paradis al biodiversității care adăpostește specii rare și peisaje spectaculoase.
          </p>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Vezi Detalii</span>
        </motion.a>

        <motion.a 
          href="https://www.sor.ro/proiect/restaurarea-ecologica-a-parcului-natural-lunca-joasa-a-prutului-inferior"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -5 }}
          className="flex flex-col bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:border-green-500/30 hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-50 p-3 rounded-xl">
              <Leaf className="w-6 h-6 text-green-600" />
            </div>
            <ArrowRight className="w-5 h-5 text-stone-300 group-hover:text-green-600 transition-colors" />
          </div>
          <h3 className="text-xl font-bold text-stone-800 mb-2 group-hover:text-green-700 transition-colors">
            Parcul Natural Lunca Joasă
          </h3>
          <p className="text-stone-600 text-sm leading-relaxed mb-4 flex-grow">
            Descoperiți proiectul de restaurare ecologică desfășurat de Societatea Ornitologică Română pentru protejarea habitatelor și a speciilor din lunca inundabilă a Prutului.
          </p>
          <span className="text-xs font-bold text-green-600 uppercase tracking-wider">Citește despre Proiect</span>
        </motion.a>
      </div>
    </div>
  </section>
);