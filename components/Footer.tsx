import React from 'react';
import { Facebook } from 'lucide-react';

export const Footer = () => (
  <footer className="bg-dark text-stone-400 py-8 border-t border-white/10">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
      <div className="mb-4 md:mb-0 text-center md:text-left">
        <h4 className="text-white font-heading font-bold text-lg">Balta Mața Rădeanu</h4>
        <p className="text-sm">Pescuit sportiv și relaxare în natură.</p>
      </div>
      <div className="flex gap-4">
        <a href="#" className="hover:text-white transition"><Facebook /></a>
      </div>
    </div>
    <div className="text-center mt-8 text-xs text-stone-600">
      &copy; {new Date().getFullYear()} Toate drepturile rezervate.
    </div>
  </footer>
);