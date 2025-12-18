import React, { useEffect, useRef, useState } from 'react';
import { Bell, User, Menu, Search, Globe, Moon, Sun, Command, Activity, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { LanguageCode, AppNotification } from '../types';
import { getTranslation } from '../utils/translations';
import { Logo } from './Logo';

interface HeaderProps {
    toggleSidebar: () => void;
    lang: LanguageCode;
    setLang: (l: LanguageCode) => void;
    isDark: boolean;
    toggleTheme: () => void;
    notifications: AppNotification[];
    onSystemCheck: () => void;
    onNavigate: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar, lang, setLang, isDark, toggleTheme, notifications, onSystemCheck, onNavigate }) => {
  const t = (key: string) => getTranslation(lang, key);
  const tickerRef = useRef<HTMLDivElement>(null);
  
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (tickerRef.current) {
        tickerRef.current.innerHTML = '';
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
        script.async = true;
        script.type = 'text/javascript';
        script.innerHTML = JSON.stringify({
            "symbols": [
                { "proName": "FOREXCOM:SPXUSD", "title": "S&P 500" },
                { "proName": "FOREXCOM:NSXUSD", "title": "US 100" },
                { "proName": "FX_IDC:EURUSD", "title": "EUR/USD" },
                { "proName": "BITSTAMP:BTCUSD", "title": "Bitcoin" },
                { "proName": "BITSTAMP:ETHUSD", "title": "Ethereum" },
                { "description": "Gold", "proName": "OANDA:XAUUSD" },
                { "description": "Nvidia", "proName": "NASDAQ:NVDA" },
                { "description": "DXY", "proName": "TVC:DXY" }
            ],
            "showSymbolLogo": true,
            "colorTheme": isDark ? "dark" : "light",
            "isTransparent": true,
            "displayMode": "adaptive",
            "locale": "en"
        });
        tickerRef.current.appendChild(script);
    }
  }, [isDark]);

  return (
    <header className="h-20 bg-terminal-panel border-b border-terminal-border flex items-center justify-between px-6 sticky top-0 z-50 transition-colors shadow-2xl">
      {/* Logo Area */}
      <div className="flex items-center gap-5 w-72 shrink-0">
        <button onClick={toggleSidebar} className="md:hidden text-terminal-muted hover:text-terminal-text">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => onNavigate('home')}>
            <Logo size="md" animated={true} />
            <div className="flex flex-col">
                <span className="font-black text-2xl tracking-tighter text-terminal-text leading-none uppercase">
                    ROUTIEX
                </span>
                <span className="text-[9px] text-terminal-muted font-bold uppercase tracking-[0.2em] mt-1 opacity-80">
                    Bayanat Tech Group
                </span>
            </div>
        </div>
      </div>

      {/* TRADINGVIEW REAL-TIME TICKER */}
      <div className="hidden xl:block flex-1 mx-6 h-14 bg-terminal-bg rounded-xl border border-terminal-border overflow-hidden relative shadow-inner group">
         <div className="tradingview-widget-container w-full h-full relative z-10" ref={tickerRef}>
             <div className="tradingview-widget-container__widget"></div>
         </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 w-auto justify-end shrink-0">
        
        {/* System Status Check */}
        <button 
            onClick={onSystemCheck}
            className="flex items-center gap-2 px-4 py-2 bg-[#1a1e2e] border border-[#2a2f45] rounded-xl hover:bg-[#2a2f45] transition-colors group shadow-lg"
        >
            <Activity size={16} className="text-green-500 group-hover:animate-pulse" />
            <span className="text-[11px] font-black text-gray-300 group-hover:text-white uppercase hidden sm:inline-block tracking-widest">Core Healthy</span>
        </button>

        {/* Theme & Lang */}
        <div className="flex items-center bg-[#0a0a0a] border border-terminal-border rounded-xl p-1 shadow-inner">
            <button onClick={toggleTheme} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-terminal-panel text-terminal-muted hover:text-terminal-text transition-colors">
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="w-px h-4 bg-terminal-border mx-1"></div>
            <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="bg-transparent border-none outline-none text-terminal-text uppercase cursor-pointer font-black text-[11px] px-2"
            >
                <option value="en">EN</option>
                <option value="ar">AR</option>
                <option value="zh">ZH</option>
            </select>
        </div>

        {/* Notifications */}
        <div className="relative">
            <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="text-terminal-muted hover:text-terminal-accent transition-colors relative p-2.5 bg-[#0a0a0a] border border-terminal-border rounded-xl shadow-lg"
            >
                <Bell size={20} />
                {notifications.some(n => !n.read) && (
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-terminal-danger rounded-full border-2 border-terminal-panel animate-pulse"></span>
                )}
            </button>
        </div>
        
        {/* Profile */}
        <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center text-white hover:ring-2 hover:ring-terminal-accent transition-all cursor-pointer shadow-xl border border-white/10">
            <User size={18} />
        </div>
      </div>
    </header>
  );
};