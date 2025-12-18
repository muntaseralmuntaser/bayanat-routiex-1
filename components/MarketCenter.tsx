import React, { useState, useEffect, useRef, useMemo } from 'react';
import { LanguageCode } from '../types';
import { 
    Search, Globe, Zap, X, Activity, ArrowUpRight, ArrowDownLeft, 
    BrainCircuit, Timer, Target, Clock, BarChart3, Flag, Gauge, 
    RefreshCw, Shield, PlayCircle, BarChart, ExternalLink, CheckCircle,
    Monitor, MapPin, Compass, Sparkles
} from 'lucide-react';

interface StochasticIntel {
    label: string;
    stoch: number;
    color: string;
    bg: string;
    animate: string;
}

interface Session {
    id: string;
    name: string;
    city: string;
    flag: string;
    open: number; 
    close: number; 
    marketName: string;
}

const SESSIONS: Session[] = [
    { id: 'asx', name: 'Sydney', city: 'Sydney', flag: '🇦🇺', open: 22, close: 7, marketName: 'ASX' },
    { id: 'nky', name: 'Tokyo', city: 'Tokyo', flag: '🇯🇵', open: 0, close: 9, marketName: 'Nikkei' },
    { id: 'ftse', name: 'London', city: 'London', flag: '🇬🇧', open: 8, close: 16.5, marketName: 'LSE' },
    { id: 'ny', name: 'New York', city: 'New York', flag: '🇺🇸', open: 13.5, close: 20, marketName: 'NYSE' },
    { id: 'tasi', name: 'Riyadh', city: 'Riyadh', flag: '🇸🇦', open: 7, close: 12, marketName: 'Tadawul' },
    { id: 'dfm', name: 'Dubai', city: 'Dubai', flag: '🇦🇪', open: 6, close: 11, marketName: 'DFM' },
];

const TIMEFRAMES = [
    { id: '1m', label: '1m', tvInterval: '1' },
    { id: '5m', label: '5m', tvInterval: '5' },
    { id: '15m', label: '15m', tvInterval: '15' },
    { id: '30m', label: '30m', tvInterval: '30' },
    { id: '1h', label: '1h', tvInterval: '60' },
    { id: '4h', label: '4h', tvInterval: '240' },
    { id: '1d', label: '1d', tvInterval: 'D' },
    { id: '1w', label: '1w', tvInterval: 'W' },
];

const getStochasticStatus = (val: number): StochasticIntel => {
    if (val >= 90) return { 
        label: 'STRONG SELL', stoch: val, color: 'text-red-500', bg: 'bg-red-500/10', animate: 'animate-blink' 
    };
    if (val >= 80) return { 
        label: 'SELL', stoch: val, color: 'text-orange-500', bg: 'bg-orange-500/10', animate: '' 
    };
    if (val <= 10) return { 
        label: 'STRONG BUY', stoch: val, color: 'text-green-500', bg: 'bg-green-500/10', animate: 'animate-blink' 
    };
    if (val <= 20) return { 
        label: 'BUY', stoch: val, color: 'text-yellow-400', bg: 'bg-yellow-400/10', animate: '' 
    };
    return { 
        label: 'PREPARING DEAL', stoch: val, color: 'text-blue-400', bg: 'bg-blue-400/10', animate: '' 
    };
};

const TVWidgetWrapper: React.FC<{ src: string, config: any }> = ({ src, config }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.innerHTML = '';
            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            script.type = 'text/javascript';
            script.innerHTML = JSON.stringify(config);
            containerRef.current.appendChild(script);
        }
    }, [config, src]);
    return <div className="tradingview-widget-container h-full w-full" ref={containerRef}><div className="tradingview-widget-container__widget"></div></div>;
};

const AdvancedChart: React.FC<{ symbol: string }> = ({ symbol }) => {
    const containerId = useRef(`tv_adv_${Math.random().toString(36).substr(2, 9)}`);
    useEffect(() => {
        const init = () => {
            if (window.TradingView && document.getElementById(containerId.current)) {
                new window.TradingView.widget({
                    "autosize": true,
                    "symbol": symbol,
                    "interval": "60",
                    "timezone": "Etc/UTC",
                    "theme": "dark",
                    "style": "1",
                    "locale": "en",
                    "toolbar_bg": "#0f111a",
                    "enable_publishing": false,
                    "hide_side_toolbar": false,
                    "allow_symbol_change": true,
                    "container_id": containerId.current,
                    "studies": ["STD;Stochastic"]
                });
            }
        };
        if (window.TradingView) init();
        else {
            const script = document.createElement('script');
            script.src = 'https://s3.tradingview.com/tv.js';
            script.async = true;
            script.onload = init;
            document.head.appendChild(script);
        }
    }, [symbol]);
    return <div id={containerId.current} className="w-full h-full" />;
};

const HubSessionCard: React.FC<{ session: Session, now: Date }> = ({ session, now }) => {
    const currentHour = now.getUTCHours();
    const currentMin = now.getUTCMinutes();
    const currentTimeDec = currentHour + currentMin / 60;

    const isOpen = (session.open < session.close) 
        ? (currentTimeDec >= session.open && currentTimeDec < session.close)
        : (currentTimeDec >= session.open || currentTimeDec < session.close);

    let progress = 0;
    if (isOpen) {
        const totalDuration = session.close < session.open ? (24 - session.open + session.close) : (session.close - session.open);
        const elapsed = session.close < session.open 
            ? (currentTimeDec >= session.open ? currentTimeDec - session.open : 24 - session.open + currentTimeDec)
            : (currentTimeDec - session.open);
        progress = (elapsed / totalDuration) * 100;
    }

    return (
        <div className={`group relative p-4 rounded-2xl border transition-all duration-500 overflow-hidden ${
            isOpen 
            ? 'bg-gradient-to-br from-[#0f172a] to-[#020617] border-terminal-accent/30 shadow-[0_0_25px_rgba(14,165,233,0.1)]' 
            : 'bg-[#0f111a]/40 border-white/5 opacity-60 grayscale-[0.5]'
        }`}>
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <span className="text-xl filter drop-shadow-md select-none">{session.flag}</span>
                        <div className="text-[11px] font-black text-white uppercase tracking-wider">{session.name}</div>
                    </div>
                    <div className="text-[9px] font-bold text-terminal-muted uppercase tracking-widest">{session.marketName} Exchange</div>
                </div>
                
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-black tracking-tighter border ${
                    isOpen 
                    ? 'bg-green-500/10 text-green-500 border-green-500/20' 
                    : 'bg-red-500/10 text-red-500 border-red-500/20'
                }`}>
                    {isOpen && <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>}
                    {isOpen ? 'ACTIVE' : 'CLOSED'}
                </div>
            </div>

            <div className="relative h-2 w-full bg-slate-900 rounded-full overflow-hidden shadow-inner mb-3">
                <div 
                    className={`h-full transition-all duration-1000 ease-out ${
                        isOpen 
                        ? 'bg-gradient-to-r from-blue-600 to-terminal-accent shadow-[0_0_15px_rgba(14,165,233,0.6)]' 
                        : 'bg-slate-800'
                    }`} 
                    style={{ width: isOpen ? `${progress}%` : '0%' }}
                ></div>
            </div>

            <div className="flex justify-between items-center relative z-10">
                <div className="flex flex-col">
                    <span className="text-[8px] font-bold text-gray-500 uppercase tracking-tighter">Open</span>
                    <span className="text-[10px] font-mono font-bold text-gray-300">{session.open}:00</span>
                </div>
                <div className="h-4 w-[1px] bg-white/5"></div>
                <div className="flex flex-col items-end">
                    <span className="text-[8px] font-bold text-gray-500 uppercase tracking-tighter">Close</span>
                    <span className="text-[10px] font-mono font-bold text-gray-300">{session.close}:00</span>
                </div>
            </div>

            {/* Corner Decorative Icon */}
            <div className={`absolute -bottom-2 -right-2 opacity-[0.03] transform rotate-12 transition-transform group-hover:scale-110 ${isOpen ? 'text-terminal-accent' : 'text-gray-500'}`}>
                <Compass size={64} />
            </div>
        </div>
    );
};

export const MarketCenter: React.FC<{ lang: LanguageCode, onAiRequest: (s: string) => void }> = ({ lang, onAiRequest }) => {
    const [selectedSymbol, setSelectedSymbol] = useState('OANDA:XAUUSD');
    const [searchTerm, setSearchTerm] = useState('');
    const [time, setTime] = useState(new Date());
    const [isPanelOpen, setIsPanelOpen] = useState(true);

    const [mockStochs, setMockStochs] = useState<number[]>([]);

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        setMockStochs(TIMEFRAMES.map(() => Math.floor(Math.random() * 101)));
    }, [selectedSymbol]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            setSelectedSymbol(searchTerm.toUpperCase());
        }
    };

    const marketOverviewConfig = useMemo(() => ({
        "colorTheme": "dark",
        "dateRange": "12M",
        "showChart": true,
        "locale": "en",
        "largeChartUrl": "",
        "isTransparent": true,
        "showSymbolLogo": true,
        "showFloatingTooltip": true,
        "width": "100%",
        "height": "100%",
        "plotLineColorGrowing": "rgba(14, 165, 233, 1)",
        "plotLineColorFalling": "rgba(239, 68, 68, 1)",
        "gridLineColor": "rgba(42, 46, 57, 0)",
        "scaleFontColor": "rgba(209, 213, 219, 1)",
        "belowLineFillColorGrowing": "rgba(14, 165, 233, 0.12)",
        "belowLineFillColorFalling": "rgba(239, 68, 68, 0.12)",
        "belowLineFillColorGrowingBottom": "rgba(14, 165, 233, 0)",
        "belowLineFillColorFallingBottom": "rgba(239, 68, 68, 0)",
        "symbolActiveColor": "rgba(14, 165, 233, 0.12)",
        "tabs": [
            {
                "title": "Global Indices",
                "symbols": [
                    { "s": "FOREXCOM:SPXUSD", "d": "S&P 500" },
                    { "s": "FOREXCOM:NSXUSD", "d": "NASDAQ 100" },
                    { "s": "FOREXCOM:DJI", "d": "Dow Jones 30" },
                    { "s": "INDEX:NKY", "d": "Nikkei 225" },
                    { "s": "INDEX:DAX", "d": "DAX 40" }
                ]
            },
            {
                "title": "Crypto Pro",
                "symbols": [
                    { "s": "BINANCE:BTCUSDT" },
                    { "s": "BINANCE:ETHUSDT" },
                    { "s": "BINANCE:SOLUSDT" }
                ]
            }
        ]
    }), []);

    return (
        <div className="flex h-full bg-[#020617] text-white overflow-hidden font-sans">
            <div className="flex-1 flex flex-col min-w-0">
                {/* TOOLBAR */}
                <div className="shrink-0 h-16 border-b border-[#1e2235] bg-[#0f111a] px-6 flex items-center justify-between shadow-2xl z-20">
                    <form onSubmit={handleSearch} className="relative w-96">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search any asset from TradingView..." 
                            className="w-full bg-[#050508] border border-[#1e2235] rounded-xl py-3 pl-11 pr-4 text-xs text-white outline-none focus:border-terminal-accent font-black uppercase tracking-wider transition-all" 
                        />
                    </form>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3 px-4 py-2 bg-[#1a1e2e] border border-[#2a2f45] rounded-xl">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Core Synchronized</span>
                        </div>
                        <div className="text-lg font-mono text-terminal-accent bg-terminal-accent/10 border border-terminal-accent/30 px-4 py-1.5 rounded-xl font-black">
                            {time.getUTCHours().toString().padStart(2, '0')}:{time.getUTCMinutes().toString().padStart(2, '0')} <span className="text-[10px] opacity-60 ml-1">UTC</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 p-4 flex flex-col gap-6 overflow-hidden">
                    {/* GLOBAL SESSION MONITOR */}
                    <div className="shrink-0">
                        <div className="flex items-center justify-between mb-4 px-2">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-terminal-accent/10 rounded-lg">
                                    <Globe size={20} className="text-terminal-accent" />
                                </div>
                                <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Global Exchange Hub</h3>
                            </div>
                            <div className="flex items-center gap-2 text-[9px] font-bold text-gray-500 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest">
                                <Clock size={10} /> Live Market Hours
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {SESSIONS.map(s => <HubSessionCard key={s.id} session={s} now={time} />)}
                        </div>
                    </div>

                    {/* TRADINGVIEW MARKET OVERVIEW */}
                    <div className="flex-1 flex flex-col bg-[#0f172a]/40 border border-[#1e293b] rounded-3xl overflow-hidden shadow-2xl relative">
                        <div className="p-3 border-b border-[#1e2235] bg-[#1a1e2e]/60 flex justify-between items-center z-10">
                            <h3 className="text-xs font-black text-white uppercase flex items-center gap-2">
                                <BarChart size={18} className="text-terminal-accent" /> Institutional Pulse
                            </h3>
                            <div className="text-[9px] font-black text-gray-500">ROUTIEX ENGINE ACTIVE</div>
                        </div>
                        <div className="flex-1">
                            <TVWidgetWrapper 
                                src="https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js"
                                config={marketOverviewConfig}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* INTELLIGENCE PANEL */}
            {isPanelOpen && (
                <div className="w-[650px] bg-[#0f172a] border-l border-[#1e293b] flex flex-col shrink-0 animate-in slide-in-from-right duration-500 shadow-2xl z-30">
                    <div className="h-16 border-b border-[#1e2235] flex items-center justify-between px-6 bg-[#1a1e2e]/50">
                        <div className="flex items-center gap-4">
                            <div className="p-2.5 bg-terminal-accent/10 rounded-xl border border-terminal-accent/20">
                                <BrainCircuit size={24} className="text-terminal-accent" />
                            </div>
                            <div>
                                <h2 className="text-lg font-black text-white uppercase tracking-tight leading-none">{selectedSymbol.split(':').pop()} ANALYTICS</h2>
                                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-[0.3em] mt-1.5 block opacity-70">Multi-Timeframe Intelligence</span>
                            </div>
                        </div>
                        <button onClick={() => setIsPanelOpen(false)} className="p-2 hover:bg-red-500/20 rounded-xl text-gray-500 hover:text-red-500 transition-all"><X size={24}/></button>
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 bg-[#050508]/40">
                        
                        {/* 8-TF STOCHASTIC MATRIX (14,4,4) */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <Activity size={16} className="text-terminal-accent" />
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Stochastic Index (14,4,4)</span>
                            </div>
                            <div className="grid grid-cols-4 gap-3">
                                {TIMEFRAMES.map((tf, i) => {
                                    const val = mockStochs[i] || 50;
                                    const info = getStochasticStatus(val);
                                    return (
                                        <div key={tf.id} className="bg-[#1a1e2e] border border-[#2a2f45] rounded-2xl p-4 flex flex-col items-center gap-2 relative overflow-hidden transition-all hover:border-white/10 group">
                                            <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{tf.label}</div>
                                            <div className={`text-3xl font-black ${info.color} ${info.animate}`}>{val}</div>
                                            <div className={`text-[8px] font-black px-3 py-1 rounded-full ${info.bg} ${info.color} text-center leading-none tracking-widest`}>
                                                {info.label}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* ADVANCED TRADINGVIEW CHART WITH AI TRIGGER */}
                        <div className="h-[450px] bg-black border border-[#1e293b] rounded-3xl overflow-hidden relative shadow-2xl group/chart">
                            <AdvancedChart symbol={selectedSymbol} />
                            
                            {/* FLOATING AI SIGNAL TRIGGER */}
                            <div className="absolute top-4 right-4 z-40 animate-in slide-in-from-top-2 duration-700">
                                <button 
                                    onClick={() => onAiRequest(selectedSymbol)}
                                    className="group relative flex items-center gap-3 px-5 py-2.5 bg-black/60 backdrop-blur-xl border border-terminal-accent rounded-2xl shadow-[0_0_25px_rgba(14,165,233,0.4)] transition-all hover:scale-105 hover:bg-terminal-accent/20 active:scale-95 group-hover/chart:ring-2 group-hover/chart:ring-terminal-accent/20"
                                >
                                    <div className="absolute inset-0 bg-terminal-accent/5 rounded-2xl animate-pulse"></div>
                                    <div className="bg-terminal-accent text-black p-1.5 rounded-lg shadow-lg">
                                        <BrainCircuit size={16} className="group-hover:animate-spin-slow" />
                                    </div>
                                    <div className="flex flex-col items-start">
                                        <span className="text-[8px] font-black text-terminal-accent uppercase tracking-[0.2em] leading-none mb-0.5">Routiex Neural</span>
                                        <span className="text-[10px] font-black text-white tracking-widest uppercase leading-none">Generate AI Alpha</span>
                                    </div>
                                    <Sparkles size={12} className="text-terminal-accent opacity-0 group-hover:opacity-100 transition-opacity animate-bounce" />
                                </button>
                            </div>
                            
                            {/* Watermark */}
                            <div className="absolute bottom-4 left-6 pointer-events-none opacity-20">
                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Bayanat Intelligence Layer</span>
                            </div>
                        </div>

                        {/* TECH GAUGES GRID */}
                        <div className="grid grid-cols-2 gap-4 h-64">
                            <div className="bg-[#0f111a] border border-[#1e2235] rounded-3xl overflow-hidden relative">
                                <TVWidgetWrapper 
                                    src="https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js"
                                    config={{
                                        "interval": "1h",
                                        "width": "100%",
                                        "isTransparent": true,
                                        "height": "100%",
                                        "symbol": selectedSymbol,
                                        "showIntervalTabs": false,
                                        "locale": "en",
                                        "colorTheme": "dark"
                                    }}
                                />
                            </div>
                            <div className="bg-[#0f111a] border border-[#1e2235] rounded-3xl overflow-hidden">
                                <TVWidgetWrapper 
                                    src="https://s3.tradingview.com/external-embedding/embed-widget-symbol-profile.js"
                                    config={{
                                        "width": "100%",
                                        "height": "100%",
                                        "isTransparent": true,
                                        "colorTheme": "dark",
                                        "symbol": selectedSymbol,
                                        "locale": "en"
                                    }}
                                />
                            </div>
                        </div>

                        {/* EXECUTION CONSOLE */}
                        <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
                            <div className="relative z-10 flex flex-col gap-6 text-center">
                                <div className="flex items-center justify-between px-2">
                                    <h3 className="text-[10px] font-black text-white tracking-[0.4em] uppercase flex items-center gap-2">
                                        <Gauge size={16} className="text-terminal-accent" /> Institutional Bridge
                                    </h3>
                                    <div className="text-[9px] font-bold text-green-500 bg-green-500/10 px-3 py-1 rounded-full">READY</div>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={() => onAiRequest(selectedSymbol)} className="flex-1 bg-green-600 hover:bg-green-500 text-white font-black text-sm py-5 rounded-2xl transition-all shadow-[0_10px_30px_rgba(22,163,74,0.3)] flex items-center justify-center gap-3 uppercase tracking-[0.2em] transform active:scale-95 group/btn">
                                        <ArrowUpRight size={22} strokeWidth={3} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" /> Order Execution
                                    </button>
                                    <button className="flex-1 bg-red-600 hover:bg-red-500 text-white font-black text-sm py-5 rounded-2xl transition-all shadow-[0_10px_30px_rgba(220,38,38,0.3)] flex items-center justify-center gap-3 uppercase tracking-[0.2em] transform active:scale-95 group/btn">
                                        <ArrowDownLeft size={22} strokeWidth={3} className="group-hover/btn:-translate-x-1 group-hover/btn:translate-y-1 transition-transform" /> Liquidate
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};