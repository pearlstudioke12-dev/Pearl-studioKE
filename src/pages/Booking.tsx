import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Zap, 
  Crown, 
  Gem,
  ArrowRight,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const services = [
  {
    id: 'studio-session',
    title: 'Studio Recording',
    icon: Zap,
    price: 75,
    unit: 'hour',
    features: ['High-end vocal booth', 'Logic Pro / Pro Tools XL', 'Producer assistance', 'Mixed master included'],
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20'
  },
  {
    id: 'creative-shoot',
    title: 'Music Video Shoot',
    icon: Crown,
    price: 1200,
    unit: 'session',
    features: ['4K Cinema Camera setup', 'Full lighting rig', 'Director of Photography', 'Color grading included'],
    color: 'text-pearl-accent',
    bg: 'bg-pearl-accent/10',
    border: 'border-pearl-accent/20',
    popular: true
  },
  {
    id: 'full-production',
    title: 'Visual EP Package',
    icon: Gem,
    price: 5000,
    unit: 'project',
    features: ['3 Music Videos', 'Spotify Canvas design', 'Studio mix/master', 'Artist consultation'],
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20'
  }
];

export default function Booking() {
  const [selectedService, setSelectedService] = useState(services[1].id);
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E2B714', '#FFFFFF', '#000000']
    });
  };

  if (isBooked) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 rounded-full bg-pearl-accent flex items-center justify-center"
        >
          <CheckCircle2 className="w-12 h-12 text-studio-black" />
        </motion.div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Booking Request Sent!</h1>
          <p className="text-pearl-secondary max-w-md mx-auto">
            Producer Pearl has been notified of your interest. Check your email for session confirmation and deposit details.
          </p>
        </div>
        <button 
          onClick={() => setIsBooked(false)}
          className="text-pearl-accent font-bold hover:underline py-4"
        >
          Book another session
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <header className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">ELEVATE YOUR <span className="text-pearl-accent italic">SOUND</span></h1>
        <p className="text-xl text-pearl-secondary">
          Book professional studio time, video shoots, and full scale production sessions with Pearl Studios.
        </p>
      </header>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => setSelectedService(service.id)}
            className={cn(
              "p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer relative group",
              selectedService === service.id 
                ? cn("bg-studio-dark", service.border) 
                : "bg-studio-card border-transparent hover:border-studio-border"
            )}
          >
            {service.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-pearl-accent text-studio-black px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6", service.bg, service.color)}>
              <service.icon className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold font-mono">${service.price}</span>
              <span className="text-pearl-secondary text-sm">/ {service.unit}</span>
            </div>

            <ul className="space-y-4 mb-8">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-pearl-secondary">
                  <CheckCircle2 className={cn("w-4 h-4 flex-shrink-0", service.color)} />
                  {feature}
                </li>
              ))}
            </ul>

            <div className={cn(
              "w-full py-4 rounded-2xl font-bold text-center transition-all",
              selectedService === service.id 
                ? "bg-white text-studio-black" 
                : "bg-studio-border text-white group-hover:bg-white/10"
            )}>
              {selectedService === service.id ? 'SELECTED' : 'SELECT PLAN'}
            </div>
          </div>
        ))}
      </div>

      {/* Booking Form Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-studio-dark border border-studio-border rounded-[3rem] p-8 lg:p-12">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Confirm Details</h2>
            <p className="text-pearl-secondary leading-relaxed">
              Fill in your details below and we'll reach out within 24 hours to finalize your appointment time.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-sm">
              <div className="w-10 h-10 rounded-full bg-studio-card flex items-center justify-center border border-studio-border">
                <MapPin className="w-5 h-5 text-pearl-accent" />
              </div>
              <div>
                <p className="font-bold text-white">Pearl Studios HQ</p>
                <p className="text-pearl-secondary">Downtown Arts District, LA</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="w-10 h-10 rounded-full bg-studio-card flex items-center justify-center border border-studio-border">
                <Clock className="w-5 h-5 text-pearl-accent" />
              </div>
              <div>
                <p className="font-bold text-white">Flex Availability</p>
                <p className="text-pearl-secondary">Mon-Sat, 10:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-studio-black rounded-2xl border border-studio-border space-y-4">
             <div className="flex items-start gap-3">
               <Info className="w-5 h-5 text-pearl-accent shrink-0 mt-0.5" />
               <p className="text-xs text-pearl-secondary leading-relaxed">
                 A 20% non-refundable deposit is required to confirm all bookings. Sessions can be rescheduled once with 48 hours notice.
               </p>
             </div>
          </div>
        </div>

        <form onSubmit={handleBooking} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-pearl-secondary uppercase tracking-widest ml-1">Full Name</label>
              <input required type="text" placeholder="John Doe" className="w-full bg-studio-card border border-studio-border rounded-xl px-4 py-3 outline-none focus:border-pearl-accent transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-pearl-secondary uppercase tracking-widest ml-1">Stage Name</label>
              <input type="text" placeholder="DJ Slick" className="w-full bg-studio-card border border-studio-border rounded-xl px-4 py-3 outline-none focus:border-pearl-accent transition-colors" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-pearl-secondary uppercase tracking-widest ml-1">Email Address</label>
            <input required type="email" placeholder="artist@example.com" className="w-full bg-studio-card border border-studio-border rounded-xl px-4 py-3 outline-none focus:border-pearl-accent transition-colors" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-pearl-secondary uppercase tracking-widest ml-1">Session Date Preference</label>
            <div className="relative">
              <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pearl-secondary" />
              <input required type="date" className="w-full bg-studio-card border border-studio-border rounded-xl px-4 py-3 outline-none focus:border-pearl-accent transition-colors appearance-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-pearl-secondary uppercase tracking-widest ml-1">Project Notes / Requirements</label>
            <textarea rows={4} placeholder="Tell us about your project..." className="w-full bg-studio-card border border-studio-border rounded-xl px-4 py-3 outline-none focus:border-pearl-accent transition-colors resize-none" />
          </div>

          <button 
            type="submit"
            className="w-full bg-pearl-accent text-studio-black h-16 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-amber-500 transition-all shadow-xl shadow-pearl-accent/10 group"
          >
            REQUEST BOOKING
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </section>
    </div>
  );
}
