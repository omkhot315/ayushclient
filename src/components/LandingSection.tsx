import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Clock, Shield, Award, ChevronRight, Scissors, Heart, Mail, MapPin, Phone, ChevronLeft, Menu, X } from 'lucide-react';
import { stylists as stylistsList } from '../data';

interface Props { onBookNow: () => void }

export default function LandingSection({ onBookNow }: Props) {
  const [activeReview, setActiveReview] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const features = [
    { icon: Clock, title: 'Instant Booking', desc: 'Book your perfect look in seconds — no forms needed', bg: 'bg-yellow-900/10' },
    { icon: Shield, title: 'Secure & Verified', desc: 'Fast OTP verification ensures your priority slot', bg: 'bg-stone-900' },
    { icon: Sparkles, title: 'Immediate Access', desc: 'Get booking confirmation sent to you immediately', bg: 'bg-yellow-900/10' },
    { icon: Award, title: 'Expert Efficiency', desc: 'Handpicked professionals who value your time', bg: 'bg-stone-900' },
  ];

  const stats = [
    { value: '15K+', label: 'Quick Bookings' },
    { value: '4.9', label: 'User Rating' },
    { value: '50+', label: 'Active Stylists' },
    { value: '8', label: 'Years of Excellence' },
  ];

  const galleryImages = [
    'https://images.pexels.com/photos/27165073/pexels-photo-27165073.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'https://images.pexels.com/photos/33442980/pexels-photo-33442980.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'https://images.pexels.com/photos/38337518/pexels-photo-38337518.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'https://images.pexels.com/photos/9534289/pexels-photo-9534289.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'https://images.pexels.com/photos/3366753/pexels-photo-3366753.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'https://images.pexels.com/photos/27165071/pexels-photo-27165071.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  ];

  const testimonials = [
    { name: 'Sarah M.', text: 'The AI booking was so easy! No hassle, just chat and done.', rating: 5 },
    { name: 'Emily R.', text: 'Love the instant confirmation. Best salon experience ever!', rating: 5 },
    { name: 'Jessica L.', text: "Emma's coloring skills are unmatched. Will definitely be back!", rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-xl border-b border-yellow-700/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-900/30 border border-yellow-300/30">
              <Scissors className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold text-yellow-500 tracking-tight leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>AYUSH<br/><span className="text-[10px] tracking-[0.2em] text-stone-400">PROFESSIONAL SALON</span></span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-400">
            <a href="#features" className="hover:text-yellow-500 transition-colors">Features</a>
            <a href="#services" className="hover:text-yellow-500 transition-colors">Services</a>
            <a href="#team" className="hover:text-yellow-500 transition-colors">Team</a>
            <a href="#gallery" className="hover:text-yellow-500 transition-colors">Gallery</a>
            <a href="#reviews" className="hover:text-yellow-500 transition-colors">Reviews</a>
          </div>
          
          <div className="hidden md:block">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onBookNow}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-sm font-bold shadow-lg shadow-yellow-900/30 hover:shadow-xl transition-shadow border border-yellow-300/30">
              Book Now
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={onBookNow}
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-xs font-bold shadow-lg shadow-yellow-900/30 border border-yellow-300/30">
              Book
            </motion.button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-yellow-500 hover:bg-stone-900 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-stone-900 border-b border-yellow-700/30 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {[
                  { name: 'Features', href: '#features' },
                  { name: 'Services', href: '#services' },
                  { name: 'Team', href: '#team' },
                  { name: 'Gallery', href: '#gallery' },
                  { name: 'Reviews', href: '#reviews' },
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-base font-semibold text-stone-300 hover:text-yellow-500 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onBookNow();
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold shadow-lg shadow-yellow-900/30 text-center"
                  >
                    Book Appointment Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-950 to-black" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-600/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-35 animate-pulse" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-6 text-center md:text-left">
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 bg-yellow-900/20 text-yellow-500 px-4 py-1.5 rounded-full text-xs font-bold border border-yellow-700/30 shadow-sm mx-auto md:mx-0">
                <Clock className="w-3.5 h-3.5" /> The Fastest Way to Book
              </motion.div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Don't Wait for Your Turn. <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">Book Now & Save Time.</span>
              </h1>
              <p className="text-lg text-stone-400 leading-relaxed max-w-lg mx-auto md:mx-0 font-medium">
                Your precious time matters. Skip the salon queues and book your appointment instantly. Walk in at your chosen time and get styled without the wait.
              </p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onBookNow}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 text-black font-bold text-lg shadow-xl shadow-yellow-900/40 hover:shadow-2xl transition-all flex items-center justify-center gap-2 border border-yellow-300/30 mx-auto md:mx-0">
                <Clock className="w-5 h-5" /> Book Instantly <ChevronRight className="w-5 h-5" />
              </motion.button>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-stone-800">
                {stats.map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="text-center md:text-left">
                    <div className="text-xl lg:text-3xl font-extrabold text-yellow-500 tracking-tight">{stat.value}</div>
                    <div className="text-[10px] sm:text-xs font-bold text-stone-500 uppercase tracking-wide mt-0.5">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative hidden md:block">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black border border-yellow-700/20">
                <img src="/images/salon-hero.jpg" alt="GlowUp Salon" className="w-full h-[500px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="bg-stone-900/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3 border border-yellow-700/30 shadow-lg">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg"><Heart className="w-5 h-5 text-black fill-black" /></div>
                    <div>
                      <p className="text-sm font-bold text-white tracking-tight">Trusted by 15,000+ clients</p>
                      <div className="flex items-center gap-1 mt-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />)}<span className="text-xs font-bold text-stone-500 ml-1">4.9 rating</span></div>
                    </div>
                  </motion.div>
                </div>
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 }} className="absolute -top-4 -right-4 bg-stone-900 rounded-2xl p-3 shadow-xl border border-yellow-700/30">
                <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-yellow-900/20 flex items-center justify-center border border-yellow-700/30"><Shield className="w-4 h-4 text-yellow-500" /></div><div><p className="text-xs font-bold text-white">Verified</p><p className="text-[10px] font-semibold text-stone-500">Secure & Reliable</p></div></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-stone-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Why Choose <span className="text-yellow-500">Ayush Professional</span>
            </h2>
            <p className="text-stone-400 font-medium mt-3 max-w-lg mx-auto italic text-sm">Because your time matters. Experience the most effortless booking process ever created.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }} className="bg-stone-900 rounded-2xl p-6 border border-yellow-700/10 hover:border-yellow-600/40 hover:shadow-xl hover:shadow-yellow-900/10 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4 border border-yellow-700/20 shadow-sm`}><f.icon className="w-6 h-6 text-yellow-500" /></div>
                <h3 className="font-bold text-white mb-1">{f.title}</h3>
                <p className="text-sm text-stone-500 font-medium leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our <span className="text-yellow-500">Services</span>
            </h2>
            <p className="text-stone-500 font-medium mt-3 text-sm italic">Premium beauty services for every need</p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: '✂️', name: 'Hair Care', price: 'From ₹99', items: ['Haircut', 'Hair Coloring', 'Hair Spa', 'Keratin'] },
              { icon: '🧔', name: 'Grooming', price: 'From ₹149', items: ['Beard Trim', 'Shaving', 'Hair Styling'] },
              { icon: '🧴', name: 'Skin Care', price: 'From ₹599', items: ['Facial', 'Cleanup', 'Detan Treatment'] },
              { icon: '💅', name: 'Nails & Spa', price: 'From ₹399', items: ['Manicure', 'Pedicure', 'Head Massage'] },
            ].map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }} onClick={onBookNow} className="bg-stone-900 rounded-3xl p-4 sm:p-8 border border-yellow-700/10 hover:border-yellow-600/40 hover:shadow-xl hover:shadow-yellow-900/20 transition-all duration-300 cursor-pointer group">
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{s.icon}</div>
                <h3 className="font-bold text-white mb-1 tracking-tight text-sm sm:text-base">{s.name}</h3>
                <p className="text-xs sm:text-sm font-bold text-yellow-500 mb-2 sm:mb-3">{s.price}</p>
                <ul className="space-y-1 hidden sm:block">{s.items.map(item => <li key={item} className="text-xs text-stone-500 font-medium flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-yellow-600" />{item}</li>)}</ul>
                <div className="mt-2 sm:mt-4 text-[10px] sm:text-xs font-bold text-yellow-500 flex items-center gap-1 group-hover:gap-2 transition-all">Book Now <ChevronRight className="w-3 h-3" /></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section id="team" className="py-20 bg-stone-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Meet Our <span className="text-yellow-500">Experts</span>
            </h2>
            <p className="text-stone-400 font-medium mt-3 text-sm italic">Our highly skilled team is dedicated to bringing out your best</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stylistsList.map((stylist, i) => (
              <motion.div key={stylist.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-stone-900 rounded-[2rem] overflow-hidden border border-yellow-700/10 shadow-sm hover:shadow-xl hover:border-yellow-600/30 transition-all duration-300 group">
                <div className="h-64 overflow-hidden relative">
                  <img src={stylist.image} alt={stylist.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-bold text-lg leading-tight">{stylist.name}</p>
                    <p className="text-yellow-500/80 text-xs mt-1 font-medium">{stylist.specialty}</p>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between border-t border-stone-800">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                    <span className="text-xs font-bold text-stone-300">{stylist.rating}</span>
                  </div>
                  <span className="text-[10px] font-bold text-yellow-500 bg-yellow-900/30 px-2 py-1 rounded-full uppercase tracking-widest border border-yellow-700/20">{stylist.experience}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Style <span className="text-yellow-500">Gallery</span>
            </h2>
            <p className="text-stone-400 font-medium mt-3 text-sm italic">A glimpse into the transformations we create</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, index) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                className="aspect-square rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-yellow-700/10 group relative cursor-pointer"
              >
                <img src={img} alt={`Gallery Image ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[0.3] group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Slider */}
      <section id="reviews" className="py-20 bg-stone-900/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Client <span className="text-yellow-500">Reviews</span>
            </h2>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden px-4">
              <motion.div
                className="flex gap-6"
                animate={{ x: `-${activeReview * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                {testimonials.map((tm) => (
                  <motion.div
                    key={tm.name}
                    className="min-w-full bg-stone-900 rounded-3xl p-8 sm:p-12 border border-yellow-700/10 shadow-xl relative"
                  >
                    <div className="absolute top-8 right-8 text-yellow-900/20 italic font-serif text-8xl pointer-events-none select-none">"</div>
                    <div className="flex gap-0.5 mb-6">
                      {[...Array(tm.rating)].map((_, j) => <Star key={j} className="w-5 h-5 fill-yellow-500 text-yellow-500" />)}
                    </div>
                    <p className="text-lg sm:text-xl text-stone-300 leading-relaxed italic font-medium relative z-10">"{tm.text}"</p>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center font-bold text-black text-lg">
                        {tm.name.charAt(0)}
                      </div>
                      <p className="text-base font-bold text-white">{tm.name}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Slider Controls */}
            <div className="flex justify-center items-center gap-4 mt-10">
              <button
                onClick={() => setActiveReview(prev => (prev > 0 ? prev - 1 : testimonials.length - 1))}
                className="p-3 rounded-full bg-stone-900 border border-yellow-700/20 text-yellow-500 hover:bg-yellow-500/10 transition-all shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveReview(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${activeReview === i ? 'w-8 bg-yellow-500' : 'bg-stone-700 hover:bg-stone-600'}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setActiveReview(prev => (prev < testimonials.length - 1 ? prev + 1 : 0))}
                className="p-3 rounded-full bg-stone-900 border border-yellow-700/20 text-yellow-500 hover:bg-yellow-500/10 transition-all shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-stone-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-gradient-to-br from-stone-900 via-stone-800 to-black rounded-3xl p-10 text-center relative overflow-hidden shadow-2xl border border-yellow-700/20">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/salon-hero.jpg')] bg-cover bg-center opacity-5" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Ready for Your <span className="text-yellow-500 underline underline-offset-8 decoration-yellow-700/50">Glow-Up</span>?</h2>
              <p className="text-stone-400 font-medium mb-8 max-w-md mx-auto">Skip the wait and book your next style in just a few taps. It's fast, easy, and secure.</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onBookNow} className="px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 text-black font-extrabold text-lg shadow-xl shadow-yellow-900/40 hover:shadow-2xl transition-all border border-yellow-300/30">✨ Book Now in Seconds</motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Find Us Section */}
      <section className="py-20 bg-stone-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Find <span className="text-yellow-500">Us</span></h2>
            <p className="text-stone-400 font-medium mt-3 text-sm italic">Visit our salon for the best grooming experience</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl overflow-hidden border border-yellow-700/10 h-[300px] md:h-[400px] shadow-lg shadow-black">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.579471180808!2d74.2274!3d16.6896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1001460d3d52d%3A0xc3b827e7f6f02242!2sRace%20Course%20Naka%2C%20Kolhapur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)' }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ayush Professional Salon Location" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-stone-900 rounded-2xl p-8 border border-yellow-700/10 flex flex-col justify-center space-y-6 shadow-xl shadow-black">
              <div>
                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>AYUSH PROFESSIONAL SALON</h3>
                <p className="text-stone-400 leading-relaxed text-sm">near, Hockey Stadium Rd, Race Course Naka, Mangalwar Peth, Kolhapur, Maharashtra 416012</p>
              </div>
              <div className="space-y-3">
                {[{ title: 'Phone', val: '087664 08227', icon: Phone }, { title: 'Email', val: 'ayushsalon.kop@gmail.com', icon: Mail }, { title: 'Working Hours', val: 'Mon - Sun: 9:00 AM - 9:00 PM', icon: Clock }].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-yellow-900/20 border border-yellow-700/20 flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-yellow-500" />
                    </div>
                    <div><p className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">{item.title}</p><p className="text-sm text-stone-200 font-semibold">{item.val}</p></div>
                  </div>
                ))}
              </div>
              <a href="https://maps.google.com/?q=Ayush+Professional+Salon+Kolhapur" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-extrabold text-sm shadow-lg shadow-yellow-900/40 hover:shadow-xl transition-all w-fit border border-white/30">
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-stone-500 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center shadow-lg shadow-yellow-900/20"><Scissors className="w-4 h-4 text-black" /></div>
                <span className="text-lg font-bold text-yellow-500 tracking-tighter" style={{ fontFamily: 'Playfair Display, serif' }}>Ayush Professional</span>
              </div>
              <div className="flex items-center gap-3 flex-wrap justify-center">
                {[
                  { href: 'https://www.instagram.com/', label: 'Instagram', icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /> },
                  { href: 'https://www.facebook.com/', label: 'Facebook', icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /> },
                  { href: 'https://x.com/', label: 'X', icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /> },
                  { href: 'https://www.youtube.com/', label: 'YouTube', icon: <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /> },
                  { href: 'https://wa.me/919876543210', label: 'WhatsApp', icon: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /> },
                  { href: 'https://maps.google.com/?q=18.5204,73.8567', label: 'Google Maps', icon: <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" /> },
                ].map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} className="w-9 h-9 rounded-xl bg-stone-900 border border-yellow-700/20 flex items-center justify-center hover:border-yellow-500 hover:bg-yellow-500/10 transition-all group">
                    <svg className="w-4 h-4 text-stone-500 group-hover:text-yellow-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-stone-900">
              <p className="text-sm text-stone-600 font-medium">© 2026 Ayush Professional Salon. All rights reserved.</p>
              <div className="flex gap-4 text-sm font-semibold">
                <a href="#" className="hover:text-yellow-500 transition-colors text-stone-500">Privacy</a>
                <a href="#" className="hover:text-yellow-500 transition-colors text-stone-500">Terms</a>
                <a href="#" className="hover:text-yellow-500 transition-colors text-stone-500">Contact</a>
                <a href="#/admin" className="hover:text-yellow-500 transition-colors text-stone-500">Admin</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
