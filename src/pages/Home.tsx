import { motion } from 'motion/react';
import { 
  Play, 
  Clock, 
  TrendingUp, 
  Plus,
  Music,
  Video,
  Mic
} from 'lucide-react';
import { cn } from '../lib/utils';

const recentProjects = [
  { id: '1', title: 'Summer Soul Remix', type: 'Audio', status: 'In Progress', date: '2h ago' },
  { id: '2', title: 'Urban Jungle MV', type: 'Video', status: 'Draft', date: '5h ago' },
  { id: '3', title: 'Neon Night Beats', type: 'Audio', status: 'Published', date: '1d ago' },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Welcome back, <span className="text-pearl-accent italic">Pearl</span></h1>
          <p className="text-pearl-secondary mt-2">What are you producing today?</p>
        </div>
        <button className="bg-pearl-accent text-studio-black px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform active:scale-95 shadow-[0_0_20px_rgba(226,183,20,0.3)]">
          <Plus className="w-5 h-5" />
          NEW PROJECT
        </button>
      </header>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Mic, label: 'Start Session', sub: 'Record audio/vocals', color: 'bg-blue-500/10 text-blue-500' },
          { icon: Video, label: 'Shoot Content', sub: 'Capture video clips', color: 'bg-purple-500/10 text-purple-500' },
          { icon: Music, label: 'Browse Beats', sub: 'Find your rhythm', color: 'bg-green-500/10 text-green-500' },
        ].map((action, i) => (
          <motion.div
            key={action.label}
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl bg-studio-card border border-studio-border hover:border-pearl-accent/50 transition-colors cursor-pointer group"
          >
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", action.color)}>
              <action.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg">{action.label}</h3>
            <p className="text-pearl-secondary text-sm">{action.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Projects */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Clock className="w-5 h-5 text-pearl-accent" />
              Recent Projects
            </h2>
            <button className="text-pearl-accent text-sm font-medium hover:underline">View All</button>
          </div>
          
          <div className="space-y-3">
            {recentProjects.map((project) => (
              <div key={project.id} className="p-4 rounded-xl bg-studio-card border border-studio-border flex items-center justify-between hover:bg-studio-border/30 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-studio-black flex items-center justify-center border border-studio-border group-hover:border-pearl-accent transition-colors">
                    <Play className="w-4 h-4 text-pearl-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium">{project.title}</h4>
                    <p className="text-xs text-pearl-secondary uppercase tracking-widest">{project.type} • {project.date}</p>
                  </div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  project.status === 'Published' ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                )}>
                  {project.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats / Trending */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-pearl-accent" />
            Insights
          </h2>
          <div className="p-6 rounded-2xl bg-studio-card border border-studio-border space-y-6">
            <div className="space-y-1">
              <span className="text-pearl-secondary text-xs uppercase tracking-widest">Total Monthly Views</span>
              <div className="text-3xl font-bold">128.4K</div>
              <div className="text-green-500 text-xs font-medium">+12% from last month</div>
            </div>
            <div className="h-px bg-studio-border" />
            <div className="space-y-1">
              <span className="text-pearl-secondary text-xs uppercase tracking-widest">Active Credits</span>
              <div className="text-3xl font-bold">450</div>
              <p className="text-pearl-secondary text-xs">Used for beat stems & export</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-pearl-accent to-amber-600 text-studio-black">
            <h3 className="font-bold text-lg">PRO TIP</h3>
            <p className="text-sm font-medium mt-1 leading-relaxed opacity-90">
              New "Cinematic Filter" pack is now available in the Video Editor.
            </p>
            <button className="mt-4 bg-studio-black text-white px-4 py-2 rounded-lg text-xs font-bold hover:scale-105 transition-transform">
              EXPLORE PACKS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
