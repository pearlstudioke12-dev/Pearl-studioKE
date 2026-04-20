import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Video, 
  Scissors, 
  Layers, 
  Subtitles, 
  Share2, 
  Save, 
  Trash2,
  Plus,
  Play,
  SkipBack,
  SkipForward,
  Camera,
  Wand2
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Editor() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [isRecording, setIsRecording] = useState(false);

  const timelineItems = [
    { id: 1, type: 'video', label: 'Intro_Scene.mov', start: 0, width: '20%' },
    { id: 2, type: 'video', label: 'Interview_Main.mv', start: '20%', width: '45%' },
    { id: 3, type: 'audio', label: 'BGM_Summer.mp3', start: '5%', width: '85%' },
    { id: 4, type: 'text', label: 'Credit_Roll', start: '85%', width: '15%' },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <Video className="text-pearl-accent" />
            Video Content Hub
          </h1>
          <div className="h-6 w-px bg-studio-border" />
          <p className="text-sm text-pearl-secondary italic font-mono uppercase tracking-widest">
            Project: Summer_Live_Session
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-3 bg-studio-card border border-studio-border rounded-xl text-pearl-secondary hover:text-white transition-colors">
            <Save className="w-5 h-5" />
          </button>
          <button className="bg-pearl-accent text-studio-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-amber-500 transition-colors shadow-lg">
            <Share2 className="w-5 h-5" />
            PUBLISH
          </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        {/* Assets Panel */}
        <aside className="bg-studio-dark border border-studio-border rounded-3xl p-6 flex flex-col gap-6 overflow-y-auto">
          <h3 className="font-bold text-sm uppercase tracking-widest flex items-center justify-between border-b border-studio-border pb-4">
            Asset Library
            <Plus className="w-4 h-4 cursor-pointer hover:text-pearl-accent transition-colors" />
          </h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-video bg-studio-black rounded-xl border border-studio-border overflow-hidden relative group cursor-pointer hover:border-pearl-accent transition-colors">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-mono tracking-tighter truncate">clip_segment_{i}.mp4</span>
                </div>
                <div className="absolute top-1 right-1 px-2 py-0.5 bg-black/50 backdrop-blur rounded text-[8px] font-bold">0:12</div>
                <img 
                  src={`https://picsum.photos/seed/video${i}/320/180`} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" 
                  alt="Clip"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content: Preview & Tools */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="flex-1 bg-studio-black border border-studio-border rounded-3xl relative overflow-hidden flex items-center justify-center group shadow-inner">
            {/* Simulation of a video preview */}
            <img 
              src="https://picsum.photos/seed/production/1280/720" 
              className="w-full h-full object-cover opacity-60" 
              alt="Preview"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

            {/* Overlays */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn("w-3 h-3 rounded-full", isRecording ? "bg-red-500 animate-pulse" : "bg-white/20")} />
                <span className="font-mono text-xs tracking-widest">
                  {isRecording ? "CAPTURE ACTIVE" : "PREVIEW MONITOR"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-pearl-accent text-studio-black px-2 py-1 rounded font-mono text-[10px] font-bold">4K</span>
                <span className="bg-white/10 backdrop-blur px-2 py-1 rounded font-mono text-[10px] font-bold">60 FPS</span>
              </div>
            </div>

            <div className="absolute bottom-12 flex items-center gap-8 bg-black/60 backdrop-blur-xl px-12 py-5 rounded-full border border-white/10 shadow-2xl opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
               <button className="text-white hover:text-pearl-accent transition-colors"><SkipBack /></button>
               <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-studio-black hover:scale-105 transition-transform active:scale-95">
                 <Play fill="currentColor" className="w-8 h-8 ml-1" />
               </button>
               <button className="text-white hover:text-pearl-accent transition-colors"><SkipForward /></button>
            </div>

            <div className="absolute top-6 right-6 flex flex-col gap-2">
               <button 
                 onClick={() => setIsRecording(!isRecording)}
                 className={cn("p-4 rounded-2xl border transition-all", isRecording ? "bg-red-500 border-red-500 text-white" : "bg-studio-dark/80 border-studio-border text-pearl-accent hover:border-pearl-accent")}
               >
                 <Camera className="w-6 h-6" />
               </button>
               <button className="p-4 rounded-2xl bg-studio-dark/80 border border-studio-border text-white hover:border-pearl-accent transition-colors">
                 <Wand2 className="w-6 h-6" />
               </button>
            </div>
          </div>

          {/* Timeline */}
          <div className="h-48 bg-studio-dark border border-studio-border rounded-3xl p-4 flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-studio-border rounded-lg transition-colors"><Scissors className="w-4 h-4 text-pearl-secondary" /></button>
                <button className="p-2 hover:bg-studio-border rounded-lg transition-colors"><Trash2 className="w-4 h-4 text-pearl-secondary" /></button>
                <button className="p-2 hover:bg-studio-border rounded-lg transition-colors text-pearl-accent"><Layers className="w-4 h-4" /></button>
              </div>
              <span className="font-mono text-xs text-pearl-secondary tabular-nums">00:15 / 01:24</span>
            </div>
            
            <div className="flex-1 relative border-t border-studio-border pt-4">
               {/* Playhead */}
               <div className="absolute top-0 bottom-0 left-[35%] w-px bg-pearl-accent z-10">
                 <div className="w-3 h-3 bg-pearl-accent rounded-full -translate-x-1/2 -mt-1 shadow-[0_0_8px_rgba(226,183,20,0.8)]" />
               </div>

               <div className="space-y-2 h-full overflow-y-auto pr-2">
                 {[1, 2, 3].map((track) => (
                   <div key={track} className="h-8 bg-studio-black/30 rounded-lg relative overflow-hidden flex items-center border border-studio-border/50">
                      {timelineItems.filter(item => track === 1 && item.type === 'video' || track === 2 && item.type === 'audio' || track === 3 && item.type === 'text').map((item, i) => (
                        <div 
                          key={i}
                          style={{ left: item.start, width: item.width }}
                          className={cn(
                            "absolute top-0 bottom-0 rounded-md border text-[10px] flex items-center px-2 font-medium truncate",
                            item.type === 'video' ? "bg-blue-500/20 border-blue-500/30 text-blue-400" :
                            item.type === 'audio' ? "bg-green-500/20 border-green-500/30 text-green-400" :
                            "bg-purple-500/20 border-purple-500/30 text-purple-400"
                          )}
                        >
                          {item.label}
                        </div>
                      ))}
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
