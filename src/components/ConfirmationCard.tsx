import { motion } from 'framer-motion';
import { BookingData, getTotalDuration, getTotalPrice } from '../types';
import { formatTime, formatPrice } from '../data';
import { CheckCircle2, CalendarDays, Clock, MapPin, Mail, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { jsPDF } from 'jspdf';

const downloadReceipt = (booking: BookingData, bookingId: string) => {
  try {
    const dateObj = new Date(booking.date + 'T00:00:00');
    const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const time = formatTime(booking.time);
    const totalDuration = getTotalDuration(booking.services);
    const totalPrice = getTotalPrice(booking.services);
    
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();
  let y = 0;

  doc.setFillColor(129, 140, 248); // indigo-400
  doc.rect(0, 0, W, 44, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text('AYUSH PROFESSIONAL SALON', W / 2, 18, { align: 'center' });
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Premium Grooming & Styling', W / 2, 26, { align: 'center' });
  doc.setFontSize(9);
  doc.text('BOOKING RECEIPT', W / 2, 38, { align: 'center' });
  y = 56;

  doc.setFillColor(238, 242, 255); // indigo-50
  doc.roundedRect(60, y - 6, W - 120, 20, 4, 4, 'F');
  doc.setDrawColor(129, 140, 248);
  doc.roundedRect(60, y - 6, W - 120, 20, 4, 4, 'S');
  doc.setFontSize(8);
  doc.setTextColor(67, 56, 202);
  doc.text('BOOKING ID', W / 2, y + 1, { align: 'center' });
  doc.setFontSize(16);
  doc.setFont('courier', 'bold');
  doc.setTextColor(79, 70, 229);
  doc.text(bookingId, W / 2, y + 10, { align: 'center' });
  y += 28;

  doc.setFillColor(245, 243, 255); // violet-50
  doc.roundedRect(20, y - 5, W - 40, 12, 3, 3, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(76, 29, 149);
  doc.text('CONFIRMED', W / 2, y + 3, { align: 'center' });
  y += 20;

  const sectionTitle = (title: string) => { doc.setFontSize(9); doc.setFont('helvetica', 'bold'); doc.setTextColor(100, 116, 139); doc.text(title, 24, y); y += 2; doc.setDrawColor(226, 232, 240); doc.line(24, y, W - 24, y); y += 7; };
  const row = (label: string, value: string) => { doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.setTextColor(100, 116, 139); doc.text(label, 28, y); doc.setFont('helvetica', 'bold'); doc.setTextColor(30, 41, 59); doc.text(value, W - 28, y, { align: 'right' }); y += 7; };

  sectionTitle('CUSTOMER INFORMATION');
  row('Name', booking.name); row('Email', booking.email); row('Phone', booking.phone); y += 4;
  sectionTitle(`SERVICES (${booking.services.length})`);
  booking.services.forEach(s => { doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.setTextColor(30, 41, 59); doc.text(`${s.name}`, 28, y); doc.setFont('helvetica', 'bold'); doc.setTextColor(79, 70, 229); doc.text(`Rs.${s.price.toLocaleString('en-IN')}  (${s.duration} min)`, W - 28, y, { align: 'right' }); y += 7; }); y += 4;
  sectionTitle('APPOINTMENT');
  row('Stylist', booking.stylist?.name || ''); row('Date', formattedDate); row('Time', time); row('Total Duration', `${totalDuration} minutes`); y += 4;

  doc.setFillColor(129, 140, 248); doc.roundedRect(20, y, W - 40, 22, 4, 4, 'F');
  doc.setFontSize(9); doc.setTextColor(255, 255, 255); doc.text('TOTAL AMOUNT', W / 2, y + 8, { align: 'center' });
  doc.setFontSize(20); doc.setFont('helvetica', 'bold'); doc.text(`Rs.${totalPrice.toLocaleString('en-IN')}`, W / 2, y + 18, { align: 'center' }); y += 32;

  doc.setFillColor(243, 237, 232); doc.roundedRect(20, y, W - 40, 28, 4, 4, 'F');
  doc.setFontSize(9); doc.setFont('helvetica', 'bold'); doc.setTextColor(120, 88, 80); doc.text('SALON LOCATION', 28, y + 8);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(120, 88, 80); doc.text('AYUSH PROFESSIONAL SALON', 28, y + 15); doc.text('near, Hockey Stadium Rd, Race Course Naka, Kolhapur', 28, y + 21); doc.text('Phone: 087664 08227', 28, y + 27); y += 36;

  doc.setDrawColor(226, 232, 240); doc.line(20, y, W - 20, y); y += 8;
  doc.setFontSize(8); doc.setFont('helvetica', 'normal'); doc.setTextColor(148, 163, 184); doc.text('© 2026 Ayush Professional Salon. All rights reserved.', W / 2, y, { align: 'center' });
  doc.save(`Ayush-Salon-Receipt-${bookingId}.pdf`);
  } catch (err) {
    console.error('PDF Download Error:', err);
    alert('Could not generate PDF. Please try again.');
  }
};

interface Props { booking: BookingData; bookingId: string }

export default function ConfirmationCard({ booking, bookingId }: Props) {
  const [showConfetti, setShowConfetti] = useState(true);
  const totalPrice = getTotalPrice(booking.services);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const dateObj = new Date(booking.date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="space-y-4">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400), y: -20, rotate: 0, scale: Math.random() * 0.5 + 0.5 }}
              animate={{ y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 20, rotate: Math.random() * 720 - 360 }}
              transition={{ duration: Math.random() * 2 + 2, delay: Math.random() * 1, ease: 'easeIn' }}
              className="absolute w-3 h-3 rounded-sm"
              style={{ backgroundColor: ['#818cf8', '#a78bfa', '#c084fc', '#e879f9', '#6366f1'][Math.floor(Math.random() * 5)] }}
            />
          ))}
        </div>
      )}

      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }} className="bg-white rounded-3xl p-6 border border-slate-100 text-center space-y-4 shadow-xl shadow-indigo-100/50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-indigo-600" />
        
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }}>
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-100">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
        </motion.div>

        <div>
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Booking Confirmed! 🎉</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">ID: <span className="text-indigo-600">{bookingId}</span></p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 space-y-3 text-left border border-slate-100">
          {booking.services.map((s) => (
            <div key={s.id} className="flex items-center justify-between text-sm">
              <span className="font-bold text-slate-700">{s.icon} {s.name}</span>
              <span className="text-xs font-black text-violet-600">{formatPrice(s.price)}</span>
            </div>
          ))}
          <div className="border-t border-slate-200 pt-2 flex items-center justify-between text-sm">
            <span className="font-bold text-slate-500 uppercase text-[10px] tracking-widest">Total</span>
            <span className="text-indigo-600 font-black text-base">{formatPrice(totalPrice)}</span>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 space-y-2 text-left border border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><CalendarDays className="w-4 h-4 text-violet-500" />{formattedDate}</div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><Clock className="w-4 h-4 text-violet-500" />{formatTime(booking.time)}</div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><MapPin className="w-4 h-4 text-violet-500" />Ayush Professional, Kolhapur</div>
        </div>

        <div className="flex items-center gap-2 bg-indigo-50/50 rounded-xl p-3 border border-indigo-100">
          <Mail className="w-4 h-4 text-indigo-600 flex-shrink-0" />
          <p className="text-[11px] font-bold text-indigo-700 text-left leading-tight">Confirmation sent to<br/><span className="text-slate-900">{booking.email}</span></p>
        </div>

        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => downloadReceipt(booking, bookingId)} 
          className="w-full py-3 rounded-2xl bg-slate-900 text-white text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg hover:bg-black transition-all">
          <Download className="w-4 h-4" /> Download PDF
        </motion.button>
      </motion.div>
    </div>
  );
}
