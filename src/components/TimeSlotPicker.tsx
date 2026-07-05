import { motion } from 'framer-motion';
import { TimeSlot } from '../types';
import { formatTime } from '../data';
import { Clock } from 'lucide-react';

interface Props { slots: TimeSlot[]; selectedTime: string; onSelect: (time: string) => void }

export default function TimeSlotPicker({ slots, selectedTime, onSelect }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-stone-500 mb-2 font-bold uppercase tracking-widest text-[10px]"><Clock className="w-4 h-4 text-yellow-500/70" />Select a Time</div>
      <div className="grid grid-cols-4 gap-1.5 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
        {slots.map(slot => (
          <motion.button
            key={slot.time}
            whileHover={slot.available ? { scale: 1.05 } : {}}
            whileTap={slot.available ? { scale: 0.95 } : {}}
            disabled={!slot.available}
            onClick={() => slot.available && onSelect(slot.time)}
            className={`rounded-xl py-2.5 px-2 text-[11px] font-bold tracking-tight transition-all duration-200 border ${
              selectedTime === slot.time
                ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-black shadow-lg shadow-yellow-900/20 border-yellow-400/30'
                : slot.available
                ? 'bg-stone-900 border-stone-800 text-stone-400 hover:bg-yellow-500/10 hover:text-yellow-500 hover:border-yellow-700/40'
                : 'bg-stone-950 text-stone-800 cursor-not-allowed line-through border-transparent opacity-40'
            }`}
          >
            {formatTime(slot.time)}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
