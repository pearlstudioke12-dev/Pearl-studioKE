import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Mic2, 
  Video, 
  Music2, 
  Calendar, 
  Layers, 
  User, 
  Settings 
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/' },
  { icon: Mic2, label: 'Audio Studio', path: '/studio' },
  { icon: Video, label: 'Video Editor', path: '/editor' },
  { icon: Music2, label: 'Beat Library', path: '/beats' },
  { icon: Layers, label: 'Portfolio', path: '/portfolio' },
  { icon: Calendar, label: 'Booking', path: '/booking' },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-studio-border h-screen sticky top-0 flex flex-col bg-studio-dark">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-pearl-accent flex items-center justify-center font-bold text-studio-black text-sm">
            P
          </div>
          <span className="font-bold text-xl tracking-tight">PEARL <span className="text-pearl-accent">STUDIOS</span></span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group text-sm font-medium",
              isActive 
                ? "bg-pearl-accent text-studio-black"
                : "text-pearl-secondary hover:text-white hover:bg-studio-card"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-studio-border">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-pearl-secondary hover:text-white hover:bg-studio-card transition-all text-sm font-medium">
          <User className="w-5 h-5" />
          <span>Pearl Pius</span>
        </button>
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-pearl-secondary hover:text-white hover:bg-studio-card transition-all text-sm font-medium">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
