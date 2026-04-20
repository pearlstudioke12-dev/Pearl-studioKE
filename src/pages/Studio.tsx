import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Square, 
  Mic, 
  Volume2, 
  Disc, 
  Download,
  Search,
  Music,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { cn, formatTime } from '../lib/utils';
import type { Beat } from '../types';

const mockBeats: Beat[] = [
  { id: 'b1', title: 'Midnight Rain', producer: 'Pearl Studios', bpm: 95, tags: ['Lo-fi', 'Soul'], duration: 184, price: 29.99 },
  { id: 'b2', title: 'Hyperdrive', producer: 'Pearl Studios', bpm: 140, tags: ['Trap', 'Cyber'], duration: 210, price: 49.99 },
  { id: 'b3', title: 'Sunset Boulevard', producer: 'Pearl Studios', bpm: 110, tags: ['Pop', 'Funk'], duration: 165, price: 34.99 },
];

export default function Studio() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordTime(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Mic className="text-pearl-accent" />
          Audio Studio
        </h1>
        <p className="text-pearl-secondary mt-1">Record vocals, mix tracks, and browse professional beats.</p>
      </header>

      {/* Recording Console */}
      <section className="bg-studio-dark border border-studio-border rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Visualizer Simulation */}
          <div className="space-y-6">
            <div className="h-48 bg-studio-black rounded-2xl border border-studio-border relative flex items-center justify-center overflow-hidden">
               {/* Waveform visualizer simulation */}
               <div className="flex items-end gap-1 px-4 h-32">
                 {Array.from({ length: 40 }).map((_, i) => (
                   <motion.div
                     key={i}
                     animate={{
                       height: isRecording ? [20, Math.random() * 80 + 20, 20] : 10
                     }}
                     transition={{
                       repeat: Infinity,
                       duration: 0.5 + Math.random() * 0.5,
                       ease: "easeInOut"
                     }}
                     className={cn(
                       "w-1 rounded-full bg-pearl-accent/50",
                       isRecording ? "bg-pearl-accent" : "bg-studio-border"
                     )}
                   />
                 ))}
               </div>
               
               <div className="absolute top-4 left-4 flex items-center gap-2">
                 <div className={cn("w-2 h-2 rounded-full", isRecording ? "bg-red-500 animate-pulse" : "bg-pearl-secondary")} />
                 <span className="text-[10px] font-mono tracking-widest uppercase opacity-50">
                   {isRecording ? "LIVE SIGNAL" : "SIGNAL STANDBY"}
                 </span>
               </div>

               <div className="absolute bottom-4 right-6 font-mono text-xl tabular-nums">
                 {formatTime(recordTime)}
               </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button 
                  onClick={toggleRecording}
                  className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg active:scale-90",
                    isRecording 
                      ? "bg-red-500 hover:bg-red-600 shadow-red-500/20" 
                      : "bg-pearl-accent hover:bg-amber-500 text-studio-black shadow-pearl-accent/20"
                  )}
                >
                  {isRecording ? <Square fill="currentColor" className="w-6 h-6" /> : <Mic className="w-8 h-8" />}
                </button>
                <div>
                  <p className="font-bold">{isRecording ? "Recording..." : "Ready to record"}</p>
                  <p className="text-xs text-pearl-secondary uppercase tracking-widest">Input: Studio Mic (Channel 1)</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-studio-black/50 p-3 rounded-xl border border-studio-border/30">
                <Volume2 className="w-4 h-4 text-pearl-secondary" />
                <div className="w-24 h-1.5 bg-studio-border rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-pearl-accent" />
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Settings */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Auto-Tune', mode: 'Advanced', icon: Disc, active: true },
              { label: 'Reverb', mode: 'Large Hall', icon: Music, active: false },
              { label: 'Compression', mode: 'Warm Tube', icon: Volume2, active: true },
              { label: 'EQ', mode: 'Vocal Boost', icon: Play, active: false },
            ].map((tool) => (
              <div key={tool.label} className={cn(
                "p-4 rounded-2xl border transition-all cursor-pointer",
                tool.active ? "bg-pearl-accent/5 border-pearl-accent/30" : "bg-studio-black/40 border-studio-border hover:border-pearl-secondary/50"
              )}>
                <div className="flex items-center justify-between mb-2">
                  <tool.icon className={cn("w-5 h-5", tool.active ? "text-pearl-accent" : "text-pearl-secondary")} />
                  <div className={cn("w-2 h-2 rounded-full", tool.active ? "bg-pearl-accent shadow-[0_0_8px_rgba(226,183,20,0.5)]" : "bg-studio-border")} />
                </div>
                <h4 className="font-bold text-sm">{tool.label}</h4>
                <p className="text-[10px] text-pearl-secondary uppercase tracking-widest">{tool.mode}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beat Library */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Disc className="text-pearl-accent" />
            Beat Library
          </h2>
          <div className="relative group min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pearl-secondary group-focus-within:text-pearl-accent transition-colors" />
            <input 
              type="text" 
              placeholder="Search by genre, BPM, or producer..."
              className="w-full bg-studio-card border border-studio-border rounded-xl pl-10 pr-4 py-2 text-sm focus:border-pearl-accent outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {mockBeats.map((beat) => (
            <motion.div
              key={beat.id}
              whileHover={{ y: -4 }}
              className="bg-studio-card border border-studio-border rounded-2xl overflow-hidden group"
            >
              <div className="aspect-video bg-gradient-to-br from-studio-border to-studio-black relative p-6 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur items-center justify-center flex hover:bg-white/20">
                     <ExternalLink className="w-4 h-4" />
                   </button>
                </div>
                <div className="bg-pearl-accent text-studio-black font-mono text-[10px] font-bold py-1 px-3 self-start rounded-full uppercase tracking-tighter">
                  {beat.bpm} BPM
                </div>
                <button className="w-16 h-16 rounded-full bg-pearl-accent text-studio-black flex items-center justify-center self-center shadow-2xl transition-transform active:scale-90 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 duration-300">
                  <Play fill="currentColor" className="w-6 h-6 ml-1" />
                </button>
                <div className="flex items-center gap-2">
                  {beat.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-bold text-pearl-secondary border border-pearl-secondary/30 px-2 py-0.5 rounded tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h4 className="font-bold">{beat.title}</h4>
                  <p className="text-xs text-pearl-secondary">{beat.producer}</p>
                </div>
                <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 transition-colors">
                  <ShoppingBag className="w-4 h-4 text-pearl-accent" />
                  <span className="font-bold text-sm">${beat.price}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
