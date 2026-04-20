import { motion } from 'motion/react';
import { Layers, Play, Music, ExternalLink, Award, Users, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import type { PortfolioItem } from '../types';

const showcasedWork: PortfolioItem[] = [
  { id: 'p1', title: 'Midnight Velocity', artist: 'Solara', type: 'music-video', coverUrl: 'https://picsum.photos/seed/music1/600/400', releaseDate: '2024' },
  { id: 'p2', title: 'Urban Echoes', artist: 'D-Low', type: 'album', coverUrl: 'https://picsum.photos/seed/music2/600/400', releaseDate: '2023' },
  { id: 'p3', title: 'After Hours', artist: 'Pearl Pius', type: 'single', coverUrl: 'https://picsum.photos/seed/music3/600/400', releaseDate: '2024' },
  { id: 'p4', title: 'Golden Skies', artist: 'Luna Rose', type: 'music-video', coverUrl: 'https://picsum.photos/seed/music4/600/400', releaseDate: '2024' },
  { id: 'p5', title: 'Void Ritual', artist: 'Xanthos', type: 'single', coverUrl: 'https://picsum.photos/seed/music5/600/400', releaseDate: '2023' },
  { id: 'p6', title: 'Coastal Waves', artist: 'The Tide', type: 'album', coverUrl: 'https://picsum.photos/seed/music6/600/400', releaseDate: '2024' },
];

export default function Portfolio() {
  return (
    <div className="space-y-16 py-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-studio-border pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-pearl-accent font-mono text-sm tracking-widest uppercase">
            <Award className="w-4 h-4" />
            Master Producer
          </div>
          <h1 className="text-6xl font-bold tracking-tighter leading-none">
            CURATED BY <br />
            <span className="text-pearl-accent italic font-serif">PEARL PIUS</span>
          </h1>
          <p className="text-pearl-secondary max-w-xl text-lg leading-relaxed">
            Multi-platinum producer and director bringing cinematic vision to urban sounds. 
            From underground rhythm to mainstream visual excellence.
          </p>
        </div>
        
        <div className="flex gap-12 border-l border-studio-border pl-12">
          <div className="space-y-1">
            <div className="text-4xl font-bold tabular-nums">50+</div>
            <div className="text-xs text-pearl-secondary uppercase tracking-widest">Videos Directed</div>
          </div>
          <div className="space-y-1">
            <div className="text-4xl font-bold tabular-nums">1.2B</div>
            <div className="text-xs text-pearl-secondary uppercase tracking-widest">Total Streams</div>
          </div>
        </div>
      </header>

      {/* Featured Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1px bg-studio-border border border-studio-border rounded-3xl overflow-hidden shadow-2xl">
        {showcasedWork.map((work) => (
          <motion.div
            key={work.id}
            whileHover={{ scale: 1.02 }}
            className="group relative aspect-[4/5] bg-studio-black overflow-hidden cursor-pointer"
          >
            <img 
              src={work.coverUrl} 
              alt={work.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-all duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-studio-black via-transparent to-transparent opacity-80" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className={cn(
                  "px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest border",
                  work.type === 'music-video' ? "border-blue-500/50 text-blue-400 bg-blue-500/10" :
                  work.type === 'album' ? "border-orange-500/50 text-orange-400 bg-orange-500/10" :
                  "border-pearl-accent/50 text-pearl-accent bg-pearl-accent/10"
                )}>
                  {work.type.replace('-', ' ')}
                </span>
                <span className="text-white/40 font-mono text-xs">{work.releaseDate}</span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-pearl-accent font-medium text-sm mb-1">{work.artist}</p>
                  <h3 className="text-2xl font-bold group-hover:text-pearl-accent transition-colors">{work.title}</h3>
                </div>
                
                <div className="flex items-center gap-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="flex-1 bg-white text-studio-black h-12 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-pearl-accent transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                    VIEW CASE
                  </button>
                  <button className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Philosophy Section */}
      <section className="bg-studio-dark border border-studio-border rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
           <Layers className="w-64 h-64" />
        </div>
        
        <div className="max-w-3xl relative z-10 space-y-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full border border-pearl-accent flex items-center justify-center">
              <Star className="text-pearl-accent w-8 h-8" />
            </div>
            <h2 className="text-4xl font-bold italic font-serif">The Studio Philosophy</h2>
          </div>
          
          <p className="text-xl text-pearl-secondary leading-relaxed font-light">
            "Art isn't just about the tools—it's about the feeling in the room. Pearl Studios was built to be a sanctuary for creators where the boundary between sound and vision disappears."
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2">
              <h4 className="font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-pearl-accent" />
                Collaborative
              </h4>
              <p className="text-sm text-pearl-secondary">We work with you, not just for you.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-white flex items-center gap-2">
                < Award className="w-4 h-4 text-pearl-accent" />
                Precise
              </h4>
              <p className="text-sm text-pearl-secondary">Every frame and frequency matters.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-white flex items-center gap-2">
                <Music className="w-4 h-4 text-pearl-accent" />
                Timeless
              </h4>
              <p className="text-sm text-pearl-secondary">Creating content that lasts forever.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
