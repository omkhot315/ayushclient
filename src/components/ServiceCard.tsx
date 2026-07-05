import { motion } from 'framer-motion';
import { Service } from '../types';
import { Clock } from 'lucide-react';
import { formatPrice } from '../data';

interface Props { service: Service; selected: boolean; onToggle: (service: Service) => void }

export default function ServiceCard({ service, selected, onToggle }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onToggle(service)}
      className={`w-full text-left rounded-2xl p-4 border-2 transition-all duration-300 ${
        selected
          ? 'border-yellow-500 bg-yellow-500/10 shadow-lg shadow-yellow-900/10'
          : 'border-stone-800 bg-stone-900 hover:border-yellow-700/40 hover:shadow-md hover:shadow-yellow-900/5'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="text-3xl">{service.icon}</div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-white text-sm tracking-tight">{service.name}</h4>
          <p className="text-xs text-stone-500 mt-0.5 line-clamp-1 italic">{service.description}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="flex items-center gap-1 text-xs text-stone-500 font-medium"><Clock className="w-3 h-3 text-yellow-500/70" /> {service.duration} min</span>
            <span className="text-xs font-black text-yellow-500">{formatPrice(service.price)}</span>
          </div>
        </div>
        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all ${selected ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 border-yellow-400 shadow-sm' : 'border-stone-700 bg-stone-800'}`}>
          {selected && <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-3.5 h-3.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></motion.svg>}
        </div>
      </div>
    </motion.button>
  );
}
