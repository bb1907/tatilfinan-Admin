import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarDays, 
  CreditCard, 
  Wallet, 
  Handshake, 
  UserPlus, 
  BrainCircuit, 
  Bell, 
  Settings,
  Plus,
  HelpCircle,
  Globe,
  Search,
  ChevronDown
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Screen } from '../types';

interface SidebarProps {
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentScreen, setScreen }) => {
  const navItems = [
    { id: 'dashboard', label: 'Panel', icon: LayoutDashboard },
    { id: 'users', label: 'Kullanıcılar', icon: Users },
    { id: 'bookings', label: 'Rezervasyonlar', icon: CalendarDays },
    { id: 'finance', label: 'Ödemeler', icon: CreditCard },
    { id: 'finance_alt', label: 'Finansman', icon: CreditCard, screen: 'finance' },
    { id: 'wallet', label: 'Cüzdan', icon: Wallet },
    { id: 'referrals', label: 'Grup/Referans', icon: UserPlus },
    { id: 'partners', label: 'Partnerler', icon: Handshake },
    { id: 'analytics', label: 'Yapay Zeka Analitiği', icon: BrainCircuit },
    { id: 'notifications', label: 'Bildirimler', icon: Bell },
    { id: 'settings', label: 'Ayarlar', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 z-40 w-64 bg-slate-900 text-slate-400 flex flex-col shadow-xl">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-tighter text-white font-headline">Tatil Finans</h1>
        <p className="text-[10px] text-slate-500 font-bold tracking-widest mt-1 uppercase">Süper Yönetici</p>
      </div>

      <nav className="flex-1 px-2 space-y-1 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = currentScreen === (item.screen || item.id);
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setScreen((item.screen || item.id) as Screen)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all duration-200 rounded-lg group",
                isActive 
                  ? "bg-cyan-900/30 text-cyan-400 border-r-4 border-cyan-500" 
                  : "hover:text-slate-100 hover:bg-slate-800/50"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300")} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-cyan-900/20">
          <Plus className="w-4 h-4" />
          <span className="text-sm">Yeni İşlem</span>
        </button>
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-3">
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100" 
            alt="Admin" 
            className="w-10 h-10 rounded-full border-2 border-cyan-500 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <p className="text-white text-sm font-bold truncate">Caner Erkin</p>
            <p className="text-slate-500 text-[10px] truncate uppercase tracking-wider">Süper Yönetici</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-white/80 backdrop-blur-xl flex justify-between items-center px-8 z-30 border-b border-slate-100">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="İşlem, kullanıcı veya rezervasyon ara..."
            className="w-full bg-slate-50 border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-cyan-500/20 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-all active:scale-95">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-all active:scale-95">
            <HelpCircle className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-all active:scale-95">
            <Globe className="w-5 h-5" />
            <span className="text-xs font-bold">TR</span>
          </button>
        </div>
        
        <div className="h-8 w-px bg-slate-200" />

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">Ahmet Yılmaz</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Süper Yönetici</p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100" 
            alt="Profile" 
            className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
            referrerPolicy="no-referrer"
          />
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </header>
  );
};
