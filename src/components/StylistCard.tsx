import { useState } from 'react';
import { motion } from 'framer-motion';
import { Stylist } from '../types';
import { Star, Scissors } from 'lucide-react';

interface Props { stylist: Stylist; selected: boolean; onSelect: (stylist: Stylist) => void }

export default function StylistCard({ stylist, selected, onSelect }: Props) {
  const [imgError, setImgError] = useState(!stylist.image);

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(stylist)}
      className={`w-full text-left rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
        selected
          ? 'border-yellow-500 shadow-lg shadow-yellow-900/40'
          : 'border-stone-800 hover:border-yellow-700/30 hover:shadow-md'
      }`}
    >
      <div className="relative h-28 overflow-hidden bg-stone-900">
        {!imgError ? (
          <img src={stylist.image} alt={stylist.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" loading="lazy" onError={() => setImgError(true)} />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone-800 to-stone-950">
            <div className="flex flex-col items-center gap-2 text-yellow-500/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-900 border border-yellow-700/20 shadow-sm">
                <Scissors className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-bold tracking-widest uppercase opacity-70">Artist</span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-2 left-3 right-3">
          <h4 className="font-bold text-white text-sm truncate tracking-tight">{stylist.name}</h4>
        </div>
        {selected && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center border border-yellow-300/50 shadow-sm">
            <svg className="w-3.5 h-3.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          </motion.div>
        )}
      </div>
      <div className="p-3 bg-stone-900">
        <p className="text-[10px] font-bold text-stone-500 uppercase tracking-wider truncate mb-1">{stylist.specialty}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-bold text-stone-300">{stylist.rating}</span>
          </div>
          <span className="text-[10px] font-black text-yellow-500/80 bg-yellow-950/30 px-1.5 py-0.5 rounded border border-yellow-700/20">{stylist.experience}</span>
        </div>
      </div>
    </motion.button>
  );
}
