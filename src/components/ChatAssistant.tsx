import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { Message, BookingData, ConversationStep, Service, Stylist, TimeSlot, getTotalDuration, getTotalPrice } from '../types';
import { generateTimeSlots, formatTime, formatPrice } from '../data';
import { otpService, bookingService, catalogService } from '../services/api';
import ServiceCard from './ServiceCard';
import StylistCard from './StylistCard';
import CalendarPicker from './CalendarPicker';
import TimeSlotPicker from './TimeSlotPicker';
import OTPInput from './OTPInput';
import BookingSummary from './BookingSummary';
import ConfirmationCard from './ConfirmationCard';
import Loader, { LoadingOverlay } from './Loader';
import t, { Lang } from '../i18n';

const initialBooking: BookingData = {
  name: '', email: '', phone: '', services: [], stylist: null, date: '', time: '', notes: '',
};

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [step, setStep] = useState<ConversationStep>('language');
  const [stepHistory, setStepHistory] = useState<ConversationStep[]>([]);
  const [booking, setBooking] = useState<BookingData>({ ...initialBooking });
  const [isTyping, setIsTyping] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [bookingId, setBookingId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasInitialized = useRef(false);

  const [lang, setLang] = useState<Lang>('en');

  // ── Step Management ──
  const navigateTo = (nextStep: ConversationStep) => {
    setStepHistory(prev => [...prev, step]);
    setStep(nextStep);
  };

  const handleBack = () => {
    if (stepHistory.length === 0) return;
    const previousStep = stepHistory[stepHistory.length - 1];
    setStepHistory(prev => prev.slice(0, -1));
    setStep(previousStep);
    
    // Clear specific data based on where we went back to
    if (previousStep === 'service') setBooking(prev => ({ ...prev, services: [] }));
    if (previousStep === 'stylist') setBooking(prev => ({ ...prev, stylist: null }));
    if (previousStep === 'date') setBooking(prev => ({ ...prev, date: '' }));
    if (previousStep === 'time') setBooking(prev => ({ ...prev, time: '' }));
    if (previousStep === 'otp') setOtpError('');

    addBotMessage(lang === 'mr' ? "तुम्हाला काही बदलायचे आहे का? 😊" : "What would you like to change? 😊", undefined, null, 400);
  };
  const [services, setServices] = useState<Service[]>([]);
  const [stylists, setStylists] = useState<Stylist[]>([]);
  const [stylistHolidayDates, setStylistHolidayDates] = useState<string[]>([]);
  const [isCatalogLoading, setIsCatalogLoading] = useState(true);
  const [isSlotsLoading, setIsSlotsLoading] = useState(false);
  const [isHolidayLoading, setIsHolidayLoading] = useState(false);

  useEffect(() => {
    setIsCatalogLoading(true);
    Promise.all([
      catalogService.getServices(),
      catalogService.getStylists()
    ]).then(([resSvc, resSty]) => {
      if (resSvc.success && resSvc.data) setServices((resSvc.data as any).data || resSvc.data as Service[]);
      if (resSty.success && resSty.data) setStylists((resSty.data as any).data || resSty.data as Stylist[]);
      setIsCatalogLoading(false);
    }).catch(() => setIsCatalogLoading(false));
  }, []);

  const scrollToBottom = () => { setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100); };

  const addBotMessage = useCallback((content: string, component?: Message['component'], data?: any, delay = 800) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now().toString() + Math.random(), type: 'bot', content, timestamp: new Date(), component, data }]);
      scrollToBottom();
    }, delay);
  }, []);

  const addUserMessage = (content: string) => {
    setMessages(prev => [...prev, { id: Date.now().toString() + Math.random(), type: 'user', content, timestamp: new Date() }]);
    scrollToBottom();
  };

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    addBotMessage(t.langPrompt.en, 'langSelect', null, 500);
  }, [addBotMessage]);

  const handleLangSelect = async (chosen: Lang) => {
    setLang(chosen);
    addUserMessage(chosen === 'en' ? '🇬🇧 English' : '🇮🇳 मराठी');
    const greets = t.greetings[chosen];
    for (let i = 0; i < greets.length; i++) {
      await new Promise<void>(res => {
        setTimeout(() => {
          setMessages(prev => [...prev, { id: `greet-${i}`, type: 'bot', content: greets[i], timestamp: new Date() }]);
          scrollToBottom();
          res();
        }, (i + 1) * 700);
      });
    }
    navigateTo('name');
  };

  const processInput = async (userInput: string) => {
    const trimmed = userInput.trim();
    if (!trimmed) return;

    switch (step) {
      case 'name': {
        if (trimmed.length < 2) { addBotMessage(t.nameShort[lang]); return; }
        addUserMessage(trimmed);
        setBooking(prev => ({ ...prev, name: trimmed }));
        navigateTo('service');
        addBotMessage(t.nameGreet[lang](trimmed), 'services');
        break;
      }
      case 'email': {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) { addBotMessage(t.invalidEmail[lang]); return; }
        addUserMessage(trimmed);
        setBooking(prev => ({ ...prev, email: trimmed }));
        setIsLoading(true);
        const result = await otpService.send(trimmed, booking.name);
        setIsLoading(false);
        if (result.success) {
          navigateTo('otp');
          addBotMessage(t.otpSent[lang](trimmed), 'otp', { email: trimmed });
        } else {
          addBotMessage(`${result.message || t.otpFail[lang]}\n\n${lang === 'mr' ? 'कृपया पुन्हा प्रयत्न करा.' : 'Please try again or use a different email.'}`);
        }
        break;
      }
      case 'phone': {
        const phoneClean = trimmed.replace(/[\s\-\(\)]/g, '');
        if (phoneClean.length < 10 || !/^\+?\d+$/.test(phoneClean)) { addBotMessage(t.invalidPhone[lang]); return; }
        addUserMessage(trimmed);
        const updatedBooking = { ...booking, phone: trimmed, notes: '' };
        setBooking(updatedBooking);
        navigateTo('summary');
        addBotMessage(t.summary[lang], 'summary', updatedBooking);
        break;
      }
      default: break;
    }
    setInput('');
  };

  const handleServiceToggle = (service: Service) => {
    if (step !== 'service') return;
    setBooking(prev => {
      const exists = prev.services.find(s => s.id === service.id);
      return exists ? { ...prev, services: prev.services.filter(s => s.id !== service.id) } : { ...prev, services: [...prev.services, service] };
    });
  };

  const handleServicesDone = () => {
    if (booking.services.length === 0) return;
    const names = booking.services.map(s => `${s.icon} ${s.name}`).join('\n');
    addUserMessage(`${names}\n\n⏱ ${getTotalDuration(booking.services)} min · ${formatPrice(getTotalPrice(booking.services))}`);
    navigateTo('stylist');
    addBotMessage(t.servicesDone[lang](booking.services.length), 'stylists');
  };

  const handleStylistSelect = async (stylist: Stylist) => {
    if (step !== 'stylist') return;
    addUserMessage(`👤 ${stylist.name}`);
    setBooking(prev => ({ ...prev, stylist }));
    setIsHolidayLoading(true);
    const hRes = await catalogService.getStylistHolidays(stylist.id);
    setIsHolidayLoading(false);
    if (hRes.success && hRes.data) {
      const hd = (hRes.data as any).data || hRes.data;
      setStylistHolidayDates((hd as any[]).filter((h: any) => h.isFullDay).map((h: any) => h.date));
    } else { setStylistHolidayDates([]); }
    navigateTo('date');
    addBotMessage(t.stylistSelected[lang](stylist.name), 'calendar');
  };

  const handleDateSelect = async (date: string) => {
    if (step !== 'date') return;
    const dateObj = new Date(date + 'T00:00:00');
    const formatted = dateObj.toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    addUserMessage(`📅 ${formatted}`);
    setBooking(prev => ({ ...prev, date }));
    const totalDuration = getTotalDuration(booking.services);
    setIsSlotsLoading(true);
    const result = await bookingService.getAvailability(date, booking.stylist?.id, totalDuration);
    setIsSlotsLoading(false);
    if (result.success && result.data && (result.data as any).stylistOnHoliday) {
      const reason = (result.data as any).holidayReason;
      setBooking(prev => ({ ...prev, date: '' }));
      addBotMessage(t.holidayMsg[lang](booking.stylist?.name || '', formatted, reason), 'calendar');
      return;
    }
    let slots: TimeSlot[];
    if (result.success && result.data) slots = (result.data as any).slots;
    else slots = generateTimeSlots(date);
    setTimeSlots(slots);
    navigateTo('time');
    addBotMessage(t.dateSelected[lang](totalDuration), 'timeslots', slots);
  };

  const handleTimeSelect = (time: string) => {
    if (step !== 'time') return;
    addUserMessage(`🕐 ${formatTime(time)}`);
    setBooking(prev => ({ ...prev, time }));
    navigateTo('email');
    addBotMessage(t.askEmail[lang]);
  };

  const handleOTPVerify = async (enteredOtp: string) => {
    setIsLoading(true);
    const result = await otpService.verify(booking.email, enteredOtp);
    setIsLoading(false);
    if (result.success) { setOtpError(''); addUserMessage('✅ OTP Verified'); navigateTo('phone'); addBotMessage(t.otpVerified[lang]); }
    else setOtpError(result.message || 'Invalid OTP');
  };

  const handleOTPResend = async () => {
    setIsLoading(true);
    const result = await otpService.resend(booking.email, booking.name);
    setIsLoading(false);
    if (result.success) { setOtpError(''); addBotMessage(t.otpResent[lang]); }
    else addBotMessage(result.message || 'Failed');
  };

  const handleConfirmBooking = async () => {
    setIsLoading(true);
    if (booking.services.length > 0 && booking.stylist) {
      const result = await bookingService.create({
        name: booking.name, email: booking.email, phone: booking.phone,
        services: booking.services.map(s => ({ id: s.id, name: s.name, category: s.category, duration: s.duration, price: s.price, icon: s.icon })),
        stylist: { id: booking.stylist.id, name: booking.stylist.name, specialty: booking.stylist.specialty },
        date: booking.date, time: booking.time, notes: booking.notes,
      });
      setIsLoading(false);
      if (result.success && result.data) {
        const rd = result.data as any;
        const id = rd.data?.bookingId || rd.bookingId;
        setBookingId(id);
        setStep('confirmed'); // Final step, don't use navigateTo
        addUserMessage('✅ Confirmed!');
        const emailSent = rd.data?.confirmationEmailSent || rd.confirmationEmailSent;
        addBotMessage(t.confirmed[lang](emailSent), 'confirmed', { booking, bookingId: id });
      } else {
        // Handle simultaneous booking conflict
        const errorMsg = result.message?.includes('booked by someone else') 
          ? t.conflictSlot[lang] 
          : (result.message || t.confirmFail[lang]);
          
        addBotMessage(`${errorMsg}\n\n${lang === 'mr' ? 'कृपया पुन्हा प्रयत्न करा.' : 'Please try again.'}`);
      }
    }
  };

  const handleStartOver = () => {
    setMessages([]);
    setBooking({ ...initialBooking });
    setStep('language');
    setStepHistory([]);
    setInput('');
    setOtpError('');
    setTimeSlots([]);
    setStylistHolidayDates([]);
    setBookingId('');
    hasInitialized.current = false;
    setTimeout(() => {
      hasInitialized.current = true;
      addBotMessage(t.langPrompt.en, 'langSelect', null, 300);
    }, 100);
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); processInput(input); };
  const showInput = ['name', 'email', 'phone'].includes(step);
  const ph = t.placeholders[lang];

  return (
    <div className="flex flex-col h-full bg-stone-950 relative">
      {isLoading && <LoadingOverlay />}

      {/* ── Back Button ── */}
      <AnimatePresence>
        {stepHistory.length > 0 && step !== 'confirmed' && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onClick={handleBack}
            className="absolute top-2 left-4 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-stone-900/80 backdrop-blur-sm border border-yellow-700/30 text-yellow-500 text-[10px] font-bold uppercase tracking-widest shadow-lg hover:bg-stone-800 transition-all"
          >
            <ArrowLeft className="w-3 h-3" />
            {t.backBtn[lang]}
          </motion.button>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 custom-scrollbar pt-10">
        <AnimatePresence>
          {messages.map(msg => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }} className={`flex gap-2 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.type === 'bot' && <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-yellow-900/20 border border-yellow-300/30"><Bot className="w-4 h-4 text-black" /></div>}
              <div className={`max-w-[85%] ${msg.type === 'user' ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-black rounded-2xl rounded-br-md px-4 py-2.5 shadow-md shadow-yellow-900/20 border border-yellow-300/30' : 'space-y-3'}`}>
                {msg.type === 'user' ? (
                  <p className="text-sm whitespace-pre-wrap font-medium">{msg.content}</p>
                ) : (
                  <>
                    <div className="bg-stone-900 rounded-2xl rounded-bl-md px-4 py-2.5 shadow-sm border border-yellow-700/20">
                      <p className="text-sm text-stone-200 whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                    </div>

                    {msg.component === 'langSelect' && step === 'language' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 mt-2">
                        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => handleLangSelect('en')} className="flex-1 py-3 rounded-2xl bg-stone-900 border-2 border-yellow-700/20 hover:border-yellow-500 shadow-sm text-center transition-all group">
                          <span className="text-2xl block mb-1">🇬🇧</span><span className="text-sm font-bold text-stone-400 group-hover:text-yellow-500 tracking-tight">English</span>
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => handleLangSelect('mr')} className="flex-1 py-3 rounded-2xl bg-stone-900 border-2 border-yellow-700/20 hover:border-yellow-500 shadow-sm text-center transition-all group">
                          <span className="text-2xl block mb-1">🇮🇳</span><span className="text-sm font-bold text-stone-400 group-hover:text-yellow-500 tracking-tight">मराठी</span>
                        </motion.button>
                      </motion.div>
                    )}

                    {/* ── Services ── */}
                    {msg.component === 'services' && step === 'service' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2 mt-2">
                        {isCatalogLoading ? <Loader color="amber" /> : (
                          <>
                            {services.map(s => <ServiceCard key={s.id} service={s} selected={booking.services.some(sel => sel.id === s.id)} onToggle={handleServiceToggle} />)}
                            {booking.services.length > 0 && (
                              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-yellow-950/20 border border-yellow-700/20 rounded-2xl p-3 space-y-2">
                                <div className="flex items-center justify-between text-xs font-bold text-yellow-500">
                                  <span>{t.selectedCount[lang](booking.services.length)}</span>
                                  <span>⏱ {getTotalDuration(booking.services)} min · {formatPrice(getTotalPrice(booking.services))}</span>
                                </div>
                                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleServicesDone} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-700 text-black text-sm font-black shadow-lg shadow-yellow-900/30 flex items-center justify-center gap-2 border border-yellow-300/30">
                                  {t.continueBtn[lang]} <ArrowRight className="w-4 h-4" />
                                </motion.button>
                              </motion.div>
                            )}
                          </>
                        )}
                      </motion.div>
                    )}

                    {msg.component === 'stylists' && step === 'stylist' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-2 mt-2">
                        {isCatalogLoading ? <div className="col-span-2"><Loader color="amber" /></div> : stylists.map(s => <StylistCard key={s.id} stylist={s} selected={booking.stylist?.id === s.id} onSelect={handleStylistSelect} />)}
                      </motion.div>
                    )}

                    {msg.component === 'calendar' && step === 'date' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-stone-900 rounded-2xl p-3 shadow-sm border border-yellow-700/20 mt-2">
                        {isHolidayLoading ? <Loader color="amber" /> : <CalendarPicker selectedDate={booking.date} onSelect={handleDateSelect} disabledDates={stylistHolidayDates} />}
                      </motion.div>
                    )}

                    {msg.component === 'timeslots' && step === 'time' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-stone-900 rounded-2xl p-3 shadow-sm border border-yellow-700/20 mt-2">
                        {isSlotsLoading ? <Loader color="amber" /> : <TimeSlotPicker slots={timeSlots} selectedTime={booking.time} onSelect={handleTimeSelect} />}
                      </motion.div>
                    )}

                    {msg.component === 'otp' && step === 'otp' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-stone-900 rounded-2xl p-4 shadow-sm border border-yellow-700/20 mt-2">
                        <OTPInput email={booking.email} onVerify={handleOTPVerify} onResend={handleOTPResend} error={otpError} />
                      </motion.div>
                    )}

                    {msg.component === 'summary' && step === 'summary' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-2">
                        <BookingSummary booking={booking} onConfirm={handleConfirmBooking} onEdit={handleStartOver} />
                      </motion.div>
                    )}

                    {msg.component === 'confirmed' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-2">
                        <ConfirmationCard booking={booking} bookingId={msg.data?.bookingId || bookingId} />
                        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleStartOver}
                          className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-700 text-black text-sm font-black shadow-lg shadow-yellow-900/20 border border-yellow-300/30">
                          {t.bookAnother[lang]}
                        </motion.button>
                      </motion.div>
                    )}
                  </>
                )}
              </div>
              {msg.type === 'user' && <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-600 to-yellow-800 flex items-center justify-center flex-shrink-0 shadow-md border border-yellow-500/30 shadow-yellow-900/20"><User className="w-4 h-4 text-black" /></div>}
            </motion.div>
          ))}
        </AnimatePresence>

        <AnimatePresence>
          {(isTyping || isLoading) && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex gap-2 items-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center shadow-md shadow-yellow-900/20 border border-yellow-300/30"><Bot className="w-4 h-4 text-black" /></div>
              <div className="bg-stone-900 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-yellow-700/20">
                <div className="flex gap-1.5">{[0, 1, 2].map(i => <motion.div key={i} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }} className="w-2 h-2 rounded-full bg-yellow-500" />)}</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={chatEndRef} />
      </div>

      <div className="border-t border-yellow-700/20 bg-stone-900 px-4 py-3">
        {showInput ? (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={isLoading}
              placeholder={step === 'name' ? ph.name : step === 'email' ? ph.email : step === 'phone' ? ph.phone : ph.default}
              className="flex-1 px-4 py-3 rounded-xl bg-stone-950 border border-yellow-700/30 text-sm text-stone-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder:text-stone-600 disabled:opacity-50"
            />
            <motion.button type="submit" disabled={isLoading} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-700 text-black flex items-center justify-center shadow-lg shadow-yellow-900/20 disabled:opacity-50 border border-yellow-300/30">
              <Send className="w-5 h-5" />
            </motion.button>
          </form>
        ) : (
          <div className="flex items-center gap-2 text-stone-500 text-sm justify-center py-2">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="font-bold tracking-tight italic text-[10px] uppercase">
              {step === 'confirmed' ? t.bottomBar[lang].confirmed
                : step === 'language' ? t.bottomBar[lang].selectLang
                : isLoading ? t.bottomBar[lang].processing
                : step === 'service' ? t.bottomBar[lang].selectService
                : t.bottomBar[lang].selectOption}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
