import React from 'react';
import { LayoutDashboard, BarChart2, Radio, Wallet, Activity, BrainCircuit, Settings, LogOut, Users, Grid, ShoppingBag, GraduationCap, Video, Trophy, Database, Globe, Rabbit, Home, MonitorPlay, Newspaper } from 'lucide-react';
import { LanguageCode, SystemAppConfig } from '../types';
import { getTranslation } from '../utils/translations';

interface SidebarProps {
    isOpen: boolean;
    currentView: string;
    setView: (view: string) => void;
    lang: LanguageCode;
    isDark?: boolean;
    appConfigs: SystemAppConfig[];
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentView, setView, lang, isDark, appConfigs }) => {
  const t = (key: string) => getTranslation(lang, key);

  // Map icon strings to components
  const iconMap: Record<string, any> = {
      'Home': Home,
      'BarChart2': BarChart2,
      'Newspaper': Newspaper,
      'Rabbit': Rabbit,
      'Video': Video,
      'Radio': Radio,
      'Trophy': Trophy,
      'Wallet': Wallet,
      'Users': Users,
      'ShoppingBag': ShoppingBag,
      'GraduationCap': GraduationCap,
      'Grid': Grid,
      'MonitorPlay': MonitorPlay
  };

  return (
    <aside className={`${isOpen ? 'translate-x-0' : (lang === 'ar' ? 'translate-x-full' : '-translate-x-full')} md:translate-x-0 fixed md:relative w-64 h-[calc(100vh-3.5rem)] bg-terminal-panel border-r border-l-0 rtl:border-l rtl:border-r-0 border-terminal-border transition-transform duration-300 z-10 flex flex-col justify-between overflow-y-auto custom-scrollbar`}>
      <div className="p-4 space-y-1">
        <div className="mb-6 px-2 text-[10px] font-black text-terminal-muted uppercase tracking-[0.2em] opacity-60 italic">Core Modules</div>
        
        {appConfigs.filter(app => app.isEnabled && app.id !== 'routiex-trading').map((item) => {
          const IconComponent = iconMap[item.icon] || Grid;
          const isAi = item.id === 'ai-analysis';
          const isHighlight = item.id === 'dashboard';

          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
                currentView === item.id 
                  ? 'bg-terminal-accent/10 text-terminal-accent border border-terminal-accent/30 shadow-lg' 
                  : 'text-terminal-muted hover:bg-terminal-bg hover:text-terminal-text border border-transparent'
              }`}
            >
              <IconComponent size={18} className={isAi ? 'text-terminal-accent' : (isHighlight ? 'text-terminal-accent' : '')} />
              <span className="truncate">{item.label}</span>
              {isHighlight && <span className="ml-auto text-[8px] bg-terminal-accent text-black px-1.5 py-0.5 rounded font-black animate-pulse">PRO</span>}
              {isAi && <div className="ml-auto w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_8px_#eab308]"></div>}
            </button>
          );
        })}

        {/* Separator */}
        <div className="my-4 border-t border-terminal-border/30"></div>

        {/* Routiex Trading - Highlighted, only if enabled */}
        {appConfigs.find(app => app.id === 'routiex-trading')?.isEnabled && (
            <button
                onClick={() => setView('routiex-trading')}
                className={`w-full flex items-center gap-3 px-3 py-3.5 text-xs font-black rounded-xl transition-all uppercase tracking-widest overflow-hidden relative group border ${
                  currentView === 'routiex-trading' 
                    ? 'bg-gradient-to-r from-red-600/20 to-transparent text-white border-red-500/30' 
                    : 'text-gray-300 border-transparent hover:bg-white/5'
                }`}
            >
                <div className="absolute inset-0 bg-red-600/5 animate-pulse"></div>
                <MonitorPlay size={18} className="text-red-500 relative z-10" />
                <span className="relative z-10">Live Trading</span>
                <div className="ml-auto bg-red-600 text-white text-[8px] px-2 py-0.5 rounded font-black relative z-10 shadow-lg">REALTIME</div>
            </button>
        )}

      </div>

      <div className="p-4 border-t border-terminal-border space-y-1 mt-auto bg-black/20">
        <button 
            onClick={() => setView('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-black uppercase tracking-widest transition-all rounded-xl ${currentView === 'settings' ? 'bg-terminal-accent/10 text-terminal-accent' : 'text-terminal-muted hover:text-terminal-text'}`}
        >
            <Settings size={18} />
            <span>Config Hub</span>
        </button>
        <button onClick={() => window.location.reload()} className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-black uppercase tracking-widest text-terminal-danger hover:bg-red-900/10 rounded-xl transition-all">
            <LogOut size={18} />
            <span>Termination</span>
        </button>
        <div className="mt-4 text-[8px] text-center text-terminal-muted font-black uppercase tracking-[0.2em] opacity-40">
            ROUTIEX CORE v4.5<br/>Bayanat Technology Group
        </div>
      </div>
    </aside>
  );
};