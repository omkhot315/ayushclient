import { motion } from 'framer-motion';
import { BookingData, getTotalDuration, getTotalPrice } from '../types';
import { formatTime, formatPrice } from '../data';
import { User, Mail, Phone, Scissors, UserCheck, CalendarDays, Clock, DollarSign } from 'lucide-react';

interface Props { booking: BookingData; onConfirm: () => void; onEdit: () => void }

export default function BookingSummary({ booking, onConfirm, onEdit }: Props) {
  const dateObj = new Date(booking.date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const totalDuration = getTotalDuration(booking.services);
  const totalPrice = getTotalPrice(booking.services);

  return (
    <div className="space-y-4">
      <div className="bg-stone-900 rounded-2xl p-5 space-y-4 border border-yellow-700/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 blur-3xl rounded-full" />
        <h4 className="font-bold text-stone-200 text-[11px] uppercase tracking-widest flex items-center gap-2 border-b border-stone-800 pb-3 mb-1">
          <CalendarDays className="w-4 h-4 text-yellow-500" /> Booking Review
        </h4>

        <div className="space-y-3 relative z-10">
          {[
            { icon: User, label: 'Name', value: booking.name },
            { icon: Mail, label: 'Email', value: booking.email },
            { icon: Phone, label: 'Phone', value: booking.phone },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3">
              <item.icon className="w-4 h-4 text-yellow-500/70 mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] uppercase tracking-widest text-stone-500 font-black">{item.label}</span>
                <p className="text-sm text-stone-200 font-bold truncate">{item.value}</p>
              </div>
            </motion.div>
          ))}

          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="flex items-start gap-3 pt-1">
            <Scissors className="w-4 h-4 text-yellow-500/70 mt-0.5 flex-shrink-0" />
            <div className="min-w-0 w-full">
              <span className="text-[9px] uppercase tracking-widest text-stone-500 font-black">Selected Services</span>
              <div className="space-y-2 mt-2 bg-stone-950 rounded-xl p-3 border border-stone-800">
                {booking.services.map(s => (
                  <div key={s.id} className="flex items-center justify-between text-xs border-b border-stone-900 last:border-0 pb-1.5 last:pb-0">
                    <span className="text-stone-300 font-bold">{s.icon} {s.name}</span>
                    <span className="text-yellow-500 font-black">{formatPrice(s.price)}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {[
            { icon: UserCheck, label: 'Stylist', value: booking.stylist?.name || '' },
            { icon: CalendarDays, label: 'Date', value: formattedDate },
            { icon: Clock, label: 'Time', value: formatTime(booking.time) },
            { icon: Clock, label: 'Total Duration', value: `${totalDuration} minutes` },
            { icon: DollarSign, label: 'Total Price', value: formatPrice(totalPrice) },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }} className="flex items-start gap-3">
              <item.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.label === 'Total Price' ? 'text-yellow-500' : 'text-yellow-500/70'}`} />
              <div className="min-w-0">
                <span className="text-[9px] uppercase tracking-widest text-stone-500 font-black">{item.label}</span>
                <p className={`text-sm font-black ${item.label === 'Total Price' ? 'text-yellow-500 text-lg' : 'text-stone-200'}`}>{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onEdit} className="flex-1 py-3 rounded-2xl border-2 border-stone-800 text-stone-500 text-xs font-black uppercase tracking-widest hover:bg-stone-900 hover:text-stone-300 transition-all">Edit</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onConfirm} className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-700 text-black text-xs font-black uppercase tracking-widest shadow-lg shadow-yellow-900/30 border border-yellow-400/20 transition-all">Confirm</motion.button>
      </div>
    </div>
  );
}
