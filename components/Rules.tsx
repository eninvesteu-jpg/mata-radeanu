import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { RULES } from '../constants';

export const Rules = () => (
  <section id="rules" className="py-24 bg-stone-50 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Regulament de Pescuit</h2>
        <p className="text-stone-600 max-w-2xl mx-auto">
          Pentru a menține calitatea pescuitului și frumusețea locului, vă rugăm să respectați următoarele reguli.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {RULES.map((rule, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4 border-l-4 border-primary hover:border-accent transition-colors group"
          >
            <div className="bg-stone-100 p-2 rounded-full text-primary group-hover:text-accent transition-colors mt-1">
              <AlertCircle size={20} />
            </div>
            <p className="text-stone-700 font-medium">{rule}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);