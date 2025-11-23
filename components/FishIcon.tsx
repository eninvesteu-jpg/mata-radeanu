import React from 'react';
import { Fish } from 'lucide-react';

interface FishIconProps {
  type: string;
}

export const FishIcon: React.FC<FishIconProps> = ({ type }) => {
  switch(type) {
    case 'fish': return <Fish className="w-10 h-10 text-orange-600" />; // Crap - Portocaliu
    case 'fish_small': return <Fish className="w-10 h-10 text-sky-500" />; // Caras - Albastru
    case 'anchor': return <Fish className="w-10 h-10 text-indigo-600" />; // Șalău - Indigo
    case 'sun': return <Fish className="w-10 h-10 text-amber-500" />; // Somn - Galben
    default: return <Fish className="w-10 h-10 text-stone-400" />;
  }
};