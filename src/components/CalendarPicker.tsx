import { motion } from 'framer-motion';
import { getNextDays } from '../data';
import { CalendarDays, Palmtree } from 'lucide-react';

interface Props { selectedDate: string; onSelect: (date: string) => void; disabledDates?: string[] }

export default function CalendarPicker({ selectedDate, onSelect, disabledDates = [] }: Props) {
  const days = getNextDays(7);
  const disabledSet = new Set(disabledDates);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-stone-500 mb-2 font-bold uppercase tracking-widest text-[10px]"><CalendarDays className="w-4 h-4 text-yellow-500/70" />Select a Date</div>
      {disabledDates.length > 0 && <div className="flex items-center gap-2 text-[10px] font-bold text-red-400 bg-red-950/20 border border-red-900/30 rounded-xl px-3 py-2"><Palmtree className="w-3.5 h-3.5" />Some dates are unavailable</div>}
      <div className="grid grid-cols-7 gap-1.5">
        {days.map(d => {
          const disabled = disabledSet.has(d.date);
          return (
            <motion.button
              key={d.date}
              whileHover={disabled ? {} : { scale: 1.05 }}
              whileTap={disabled ? {} : { scale: 0.95 }}
              onClick={() => !disabled && onSelect(d.date)}
              disabled={disabled}
              className={`rounded-xl p-2 text-center transition-all duration-200 relative border ${
                disabled
                  ? 'bg-stone-900 text-stone-700 cursor-not-allowed border-stone-800'
                  : selectedDate === d.date
                  ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-black shadow-lg shadow-yellow-900/20 border-yellow-400/30'
                  : 'bg-stone-900 border-stone-800 text-stone-400 hover:bg-yellow-500/10 hover:text-yellow-500 hover:border-yellow-700/40'
              }`}
            >
              <div className="text-[10px] font-bold uppercase tracking-tighter opacity-70">{d.day}</div>
              <div className="text-sm font-black mt-0.5">{d.label.split(' ')[1]}</div>
              <div className="text-[10px] font-bold opacity-70">{d.label.split(' ')[0]}</div>
              {disabled && <Palmtree className="w-3 h-3 mx-auto mt-0.5 opacity-30" />}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
