import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Play, TrendingUp, TrendingDown, Activity, Users, Tv, Rabbit, Zap, Menu, ChevronDown, AlertCircle, RefreshCw, Radio, Layers, BrainCircuit, ArrowUpRight, ArrowDownRight, Lock, Cpu, BarChart3, MoreHorizontal, Calendar, Megaphone, Bell, Gauge, Timer, ExternalLink, DollarSign, Clock, Globe, Map, Droplets, Scale, Percent, BarChart4, Coins, Shield, Trophy, Gift, MessageCircle, Share2, Server, Link2, List, Wifi, Settings, Terminal, Image as ImageIcon, Target, X, Filter, Maximize, Minimize } from 'lucide-react';
import { TopAnalysts3D } from './TopAnalysts3D';
import { AiSignalResponse } from '../types';
import { Area, AreaChart, ResponsiveContainer, BarChart, Bar, Cell, Tooltip, XAxis, YAxis, PieChart, Pie, LineChart, Line, RadialBarChart, RadialBar } from 'recharts';
import { Logo } from './Logo';

declare global {
    interface Window {
        Hls: any;
        TradingView: any;
    }
}

interface Props {
    onShowSignal?: (signal: AiSignalResponse) => void;
}

export interface TVChannel {
    id: string;
    name: string;
    streamUrl: string;
    fallbackUrl?: string;
    type: string;
    lang: string; // Used as Region/Country
    viewers: string;
    category: string;
    logo: string;
}

// Helper to get flags from country string
const getFlag = (country: string): string => {
    const map: Record<string, string> = {
        'USA': '🇺🇸',
        'UK': '🇬🇧',
        'Qatar': '🇶🇦',
        'France': '🇫🇷',
        'Germany': '🇩🇪',
        'Singapore': '🇸🇬',
        'Global': '🌐'
    };
    return map[country] || '🌐';
};

// PREMIUM LIVE CHANNELS
export const CHANNELS: TVChannel[] = [
    { 
        id: 'bloomberg', 
        name: "Bloomberg TV US", 
        streamUrl: "https://tv.garden/us/USmuuhVA4Jtz9O?autoplay=1&mute=1", 
        type: "Finance", 
        lang: "USA", 
        viewers: "1.2M", 
        category: "Markets",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Bloomberg_Television_logo.svg/512px-Bloomberg_Television_logo.svg.png"
    },
    { 
        id: 'cnbc', 
        name: "CNBC International", 
        streamUrl: "https://www.youtube.com/embed/V0I5eglJMRI?autoplay=1&mute=1", 
        type: "Finance", 
        lang: "USA", 
        viewers: "850k", 
        category: "Markets",
        logo: "https://upload.wikimedia.org/wikipedia/commons/e/e3/CNBC_logo.svg"
    },
    { 
        id: 'skynews', 
        name: "Sky News", 
        streamUrl: "https://www.youtube.com/embed/9Auq9mYxFEE?autoplay=1&mute=1", 
        type: "News", 
        lang: "UK", 
        viewers: "450k", 
        category: "Economy",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Sky_News_logo_2018.svg/1200px-Sky_News_logo_2018.svg.png"
    },
    { 
        id: 'aljazeera', 
        name: "Al Jazeera", 
        streamUrl: "https://www.youtube.com/embed/Ssh9_kP_Ccs?autoplay=1&mute=1", 
        type: "News", 
        lang: "Qatar", 
        viewers: "890k", 
        category: "Global",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/Aljazeera_eng.svg/512px-Aljazeera_eng.svg.png"
    },
    { 
        id: 'bbc', 
        name: "BBC News", 
        streamUrl: "https://www.youtube.com/embed/lx773f62?autoplay=1&mute=1", 
        type: "News", 
        lang: "UK", 
        viewers: "1.5M", 
        category: "Global",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/BBC_News_2019.svg/1200px-BBC_News_2019.svg.png"
    },
    { 
        id: 'france24', 
        name: "France 24", 
        streamUrl: "https://www.youtube.com/embed/pS9v6nI73W0?autoplay=1&mute=1", 
        type: "News", 
        lang: "France", 
        viewers: "120k", 
        category: "Europe",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/France_24_logo.svg/512px-France_24_logo.svg.png"
    },
    { 
        id: 'dw', 
        name: "DW News", 
        streamUrl: "https://www.youtube.com/embed/V6S6t-p7vXk?autoplay=1&mute=1", 
        type: "News", 
        lang: "Germany", 
        viewers: "210k", 
        category: "Europe",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/DW-Logo.svg/512px-DW-Logo.svg.png"
    },
    { 
        id: 'cna', 
        name: "CNA Insider", 
        streamUrl: "https://www.youtube.com/embed/XWq5kBlakcQ?autoplay=1&mute=1", 
        type: "Finance", 
        lang: "Singapore", 
        viewers: "180k", 
        category: "Asia",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/CNA_logo.svg/1200px-CNA_logo.svg.png"
    }
];

const INITIAL_INDICATORS = [
    { id: 'BTCUSDT', name: 'BITCOIN', price: 69420.00, chg: 120.50, pct: 0.18, data: [69000, 69100, 69200, 69150, 69300, 69400, 69350, 69420], isLive: true, flash: '' },
    { id: 'PAXGUSDT', name: 'GOLD', price: 2180.50, chg: 15.20, pct: 0.70, data: [2160, 2165, 2170, 2168, 2175, 2180, 2178, 2180], isLive: true, flash: '' },
    { id: 'SPX', name: 'S&P 500', price: 5150.45, chg: 25.10, pct: 0.49, data: [5120, 5130, 5125, 5140, 5145, 5150, 5148, 5150], isLive: false, flash: '' },
    { id: 'IXIC', name: 'NASDAQ', price: 16200.50, chg: 85.20, pct: 0.53, data: [16000, 16050, 16100, 16080, 16150, 16200, 16180, 16200], isLive: false, flash: '' },
    { id: 'DJI', name: 'DOW JONES', price: 38950.20, chg: 140.50, pct: 0.36, data: [38800, 38850, 38900, 38880, 38920, 38950, 38940, 38950], isLive: false, flash: '' },
    { id: 'EURUSDT', name: 'EUR/USD', price: 1.0920, chg: 0.0015, pct: 0.14, data: [1.089, 1.090, 1.091, 1.0905, 1.0915, 1.092, 1.0918, 1.092], isLive: true, flash: '' },
    { id: 'ETHUSDT', name: 'ETHEREUM', price: 3950.20, chg: 45.30, pct: 1.15, data: [3900, 3910, 3920, 3915, 3930, 3940, 3945, 3950], isLive: true, flash: '' },
    { id: 'SOLUSDT', name: 'SOLANA', price: 148.50, chg: 5.20, pct: 3.65, data: [140, 142, 143, 142, 145, 146, 148, 148.5], isLive: true, flash: '' },
];

const AnimatedGlobeLogo = () => (
    <div className="w-12 h-12 bg-terminal-accent/10 border border-terminal-accent/30 rounded-2xl flex items-center justify-center relative overflow-hidden group/globe">
        <div className="absolute inset-0 bg-terminal-accent/20 animate-pulse"></div>
        <Globe size={28} className="text-terminal-accent animate-spin-slow" strokeWidth={1.5} />
        <div className="absolute inset-0 bg-gradient-to-tr from-terminal-accent/0 via-terminal-accent/20 to-terminal-accent/0 animate-shimmer pointer-events-none"></div>
    </div>
);

const EarthIdleScreen = () => (
    <div className="w-full h-full bg-[#050508] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="relative w-64 h-64 md:w-[480px] md:h-[480px] rounded-full group transition-all duration-1000">
            <div className="absolute inset-0 bg-blue-500/20 blur-[120px] rounded-full animate-pulse"></div>
            <div className="w-full h-full rounded-full border-2 border-terminal-accent/30 flex items-center justify-center overflow-hidden shadow-[0_0_80px_rgba(14,165,233,0.4)] bg-gradient-to-br from-[#0a1a3a] via-[#050508] to-black relative">
                 {/* Globe SVG Layer - Explicit size to avoid script rendering issues */}
                 <div className="absolute inset-0 animate-spin-slow opacity-30 flex items-center justify-center p-12">
                    <Globe size="100%" className="text-terminal-accent/50" strokeWidth={0.5} />
                 </div>
                 
                 {/* Grid Lines Overlay */}
                 <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(14,165,233,0.1)_100%)] pointer-events-none"></div>

                 <div className="relative z-10 flex flex-col items-center gap-6">
                    <div className="w-24 h-24 bg-terminal-accent/20 rounded-full flex items-center justify-center border border-terminal-accent/40 shadow-[0_0_40px_rgba(14,165,233,0.3)] animate-bounce-slow">
                        <Rabbit size={48} className="text-terminal-accent" />
                    </div>
                    <div className="text-center px-4">
                        <h4 className="text-xl md:text-2xl font-black text-white tracking-[0.2em] uppercase mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Rotex Orbital Network</h4>
                        <p className="text-[10px] md:text-xs text-terminal-accent font-black tracking-[0.4em] uppercase opacity-80 animate-pulse">Standby for Earth Feed</p>
                    </div>
                 </div>
            </div>
            
            {/* Orbiting Ring Decoration */}
            <div className="absolute inset-[-40px] rounded-full border border-terminal-accent/5 border-dashed animate-spin-slow opacity-20"></div>
        </div>
        
        <div className="absolute bottom-10 flex items-center gap-8 text-[11px] font-black text-gray-500 tracking-widest uppercase bg-[#0f111a]/80 px-6 py-2 rounded-full border border-white/5 backdrop-blur-md">
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Network: Online</span>
            <span>Uptime: 99.98%</span>
            <span className="flex items-center gap-2"><Globe size={12} className="text-terminal-accent"/> Region: Global Hub</span>
        </div>
    </div>
);

const PlatformStatusStrip = () => (
    <div className="flex items-center gap-3 bg-[#0f111a] border-b border-[#1e2235] px-6 py-1 overflow-x-auto no-scrollbar shrink-0 h-10">
        <div className="flex items-center gap-3 mr-6 border-r border-[#1e2235] pr-6">
            <Server size={14} className="text-terminal-accent" />
            <span className="text-xs font-black text-gray-400 uppercase whitespace-nowrap tracking-widest">SaaS Status</span>
        </div>
        {[
            { name: 'MetaTrader 4', status: 'online', color: 'text-blue-500', ping: '12ms' },
            { name: 'MetaTrader 5', status: 'online', color: 'text-blue-400', ping: '14ms' },
            { name: 'TradingView', status: 'online', color: 'text-white', ping: '45ms' },
            { name: 'cTrader', status: 'offline', color: 'text-green-600', ping: '-' },
            { name: 'Binance API', status: 'online', color: 'text-yellow-500', ping: '88ms' },
            { name: 'FIX Protocol', status: 'online', color: 'text-purple-500', ping: '2ms' },
        ].map((p, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#1a1e2e] px-3 py-1 rounded-xl border border-[#2a2f45] shrink-0 opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                <div className={`w-2 h-2 rounded-full ${p.status === 'online' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <span className={`text-[10px] font-black ${p.color} uppercase tracking-wider`}>{p.name}</span>
                {p.status === 'online' && <span className="text-[9px] text-gray-500 font-mono">{p.ping}</span>}
            </div>
        ))}
        <div className="flex-1"></div>
        <div className="text-[10px] text-gray-500 font-mono hidden md:block">
            ST: {new Date().toLocaleTimeString()} UTC
        </div>
    </div>
);

export const LiveStreamPlayer: React.FC<{ url: string, fallbackUrl?: string, autoPlay?: boolean, onMinimize?: () => void, isTheater?: boolean }> = ({ url, fallbackUrl, autoPlay = true, onMinimize, isTheater }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);
    const hlsRef = useRef<any>(null);
    const [isUsingFallback, setIsUsingFallback] = useState(false);
    const activeUrl = isUsingFallback && fallbackUrl ? fallbackUrl : url;
    const isM3U8 = activeUrl && activeUrl.includes('.m3u8');
    const isEmbed = !isM3U8 && !activeUrl.includes('.mp4');

    useEffect(() => {
        setIsUsingFallback(false);
        setError(false);
        setLoading(true);
    }, [url]);

    useEffect(() => {
        if (isEmbed) {
            setLoading(false);
            return;
        }
        const video = videoRef.current;
        if (!video) return;
        const cleanup = () => {
             if (hlsRef.current) {
                hlsRef.current.destroy();
                hlsRef.current = null;
            }
        };
        cleanup();
        const handleError = () => {
            if (fallbackUrl && !isUsingFallback) {
                setIsUsingFallback(true);
                setLoading(true);
            } else {
                setLoading(false);
                setError(true);
            }
        };
        if (isM3U8 && window.Hls && window.Hls.isSupported()) {
            const hls = new window.Hls({ enableWorker: true, lowLatencyMode: true });
            hlsRef.current = hls;
            try {
                hls.loadSource(activeUrl);
                hls.attachMedia(video);
                hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
                    setLoading(false);
                    if (autoPlay) video.play().catch(() => {});
                });
            } catch (err) { handleError(); }
        } else {
            video.src = activeUrl;
            video.oncanplay = () => setLoading(false);
            video.onerror = handleError;
            if (autoPlay) video.play().catch(() => {});
        }
        return cleanup;
    }, [activeUrl, isM3U8, isEmbed, autoPlay, fallbackUrl, isUsingFallback]);

    return (
        <div className="w-full h-full bg-black relative shadow-2xl group">
            {loading && <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20"><div className="w-10 h-10 border-4 border-terminal-accent border-t-transparent rounded-full animate-spin"></div></div>}
            <div className="absolute top-4 left-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-red-600 text-white px-3 py-1 rounded text-[10px] font-black flex items-center gap-2 animate-pulse">
                    <Radio size={12} /> BROADCAST LIVE
                </div>
            </div>
            <div className="absolute top-4 right-4 z-30 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                    onClick={onMinimize}
                    className="p-2 bg-black/60 hover:bg-terminal-accent text-white hover:text-black rounded-xl transition-all border border-white/10 shadow-lg"
                    title="Return to Base"
                >
                    <X size={24}/>
                </button>
            </div>
            {isEmbed ? (
                <iframe src={activeUrl} className="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title="Live Stream" />
            ) : (
                <video ref={videoRef} controls={true} autoPlay={autoPlay} muted={true} playsInline crossOrigin="anonymous" className="w-full h-full object-cover" />
            )}
            <div className="absolute bottom-4 right-4 opacity-30 pointer-events-none text-white text-[10px] font-black italic tracking-widest uppercase">
                Rotex Media Global
            </div>
        </div>
    );
};

const InstitutionalDepth = () => {
    const gaugeData = [{ name: 'Buy', value: 65, fill: '#10b981' }];
    const flowData = [
        { name: 'Tech', buy: 400, sell: 240 },
        { name: 'Finance', buy: 300, sell: 139 },
        { name: 'Energy', buy: 200, sell: 580 },
    ];
    return (
        <div className="bg-[#0f111a] border border-[#1e2235] rounded-2xl p-5 flex flex-col h-full relative overflow-hidden shadow-xl">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-black text-white uppercase flex items-center gap-3 tracking-widest">
                    <Layers size={18} className="text-terminal-accent" /> Institutional Depth
                </h3>
                <span className="text-[9px] font-black bg-blue-600 text-white px-3 py-1 rounded-full shadow-lg">DARK POOL v2</span>
            </div>
            <div className="grid grid-cols-2 gap-4 flex-1">
                <div className="bg-[#1a1e2e] rounded-2xl p-2 flex flex-col items-center justify-center relative min-h-[80px] shadow-inner">
                    <div className="w-full h-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={gaugeData} startAngle={180} endAngle={0} innerRadius={25} outerRadius={40} dataKey="value" stroke="none"><Cell fill="#10b981" /></Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="absolute bottom-2 text-center">
                        <div className="text-2xl font-black text-white leading-none tracking-tighter">65%</div>
                        <div className="text-[8px] text-green-500 uppercase font-black tracking-widest mt-1">Order Bias</div>
                    </div>
                </div>
                <div className="flex flex-col justify-center space-y-3">
                    {flowData.map((d, i) => (
                        <div key={i}>
                            <div className="flex justify-between text-[9px] text-gray-400 mb-1.5 font-bold uppercase tracking-wider">
                                <span>{d.name}</span>
                                <span className={d.buy > d.sell ? 'text-green-500' : 'text-red-500'}>{d.buy > d.sell ? 'Accumulating' : 'Distributing'}</span>
                            </div>
                            <div className="flex h-2 rounded-full overflow-hidden bg-gray-800 shadow-inner">
                                <div className="bg-green-500" style={{ width: `${(d.buy / (d.buy + d.sell)) * 100}%` }}></div>
                                <div className="bg-red-500" style={{ width: `${(d.sell / (d.buy + d.sell)) * 100}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-[#1e2235]">
                <div><div className="text-[8px] text-gray-500 uppercase font-black mb-1">Total Gamma</div><div className="text-xs font-black text-white">$4.2B</div></div>
                <div><div className="text-[8px] text-gray-500 uppercase font-black mb-1">Dark Pool %</div><div className="text-xs font-black text-terminal-accent">42.8%</div></div>
                <div><div className="text-[8px] text-gray-500 uppercase font-black mb-1">Smart Money</div><div className="text-xs font-black text-green-500">+$128M</div></div>
            </div>
        </div>
    );
};

export const HomeDashboard: React.FC<Props> = ({ onShowSignal }) => {
    // Set activeChannel to null by default to prioritize the TV Global Earth animation
    const [activeChannel, setActiveChannel] = useState<TVChannel | null>(null);
    // theater mode set to false by default to match the requested layout with visible directory
    const [isTheater, setIsTheater] = useState(false);
    const [selectedRegion, setSelectedRegion] = useState('All');
    const [liveTickers, setLiveTickers] = useState(INITIAL_INDICATORS);

    useEffect(() => {
        let ws: WebSocket | null = null;
        try {
            ws = new WebSocket('wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker/solusdt@ticker/paxgusdt@ticker/eurusdt@ticker');
            ws.onmessage = (event) => {
                const data = JSON.parse(event.data).data;
                const price = parseFloat(data.c);
                setLiveTickers(prev => prev.map(t => t.id === data.s ? { ...t, price, flash: price > t.price ? 'bg-green-500/20' : 'bg-red-500/20' } : { ...t, flash: '' }));
            };
        } catch (e) {}
        const sim = setInterval(() => {
            setLiveTickers(prev => prev.map(t => t.isLive ? t : { ...t, price: t.price + (Math.random() - 0.5) * 2, flash: Math.random() > 0.5 ? 'bg-green-500/10' : 'bg-red-500/10' }));
        }, 3000);
        return () => { ws?.close(); clearInterval(sim); };
    }, []);

    const regions = ['All', ...Array.from(new Set(CHANNELS.map(c => c.lang)))];
    const filteredChannels = CHANNELS.filter(ch => selectedRegion === 'All' || ch.lang === selectedRegion);

    const handleChannelSelect = (ch: TVChannel) => {
        setActiveChannel(ch);
        // Keep directory visible for better user selection flow as seen in screenshot
    };

    const handleMinimize = () => {
        setIsTheater(false);
        setActiveChannel(null); 
    };

    return (
        <div className="flex flex-col h-full bg-[#020617] overflow-hidden">
            <PlatformStatusStrip />
            <div className="bg-terminal-accent/5 border-b border-terminal-accent/20 h-9 flex items-center overflow-hidden shrink-0 relative shadow-md">
                <div className="absolute left-0 bg-terminal-accent text-black px-6 h-full flex items-center text-[10px] font-black uppercase z-20 tracking-[0.2em] shadow-2xl">CORE FEED</div>
                <div className="animate-marquee whitespace-nowrap flex items-center gap-16 pl-48">
                    <span className="text-xs text-white font-mono font-black"><span className="text-green-500">BTC</span> $69,420.21 (+4.2%)</span>
                    <span className="text-xs text-white font-mono font-black"><span className="text-yellow-500">XAU</span> $2,180.50 (+1.2%)</span>
                    <span className="text-xs text-white font-mono font-black"><span className="text-blue-500">SPX</span> 5,150.45 (+0.8%)</span>
                    <span className="text-xs text-white font-mono font-black flex items-center gap-2 text-gray-400">| <Megaphone size={12}/> Institutional BULLISH FLOW on NVIDIA Corp detected @ DARK POOL.</span>
                </div>
            </div>

            <div className="flex-1 p-4 grid grid-cols-12 gap-4 overflow-hidden min-h-0">
                <div className={`col-span-12 lg:col-span-8 flex flex-col h-full bg-[#0f111a] border border-[#1e2235] rounded-[2rem] overflow-hidden shadow-2xl min-h-0 transition-all duration-700 ${isTheater ? 'ring-2 ring-terminal-accent/40 shadow-terminal-accent/10' : ''}`}>
                    <div className="h-20 flex border-b border-[#1e2235] shrink-0 bg-gradient-to-r from-black/20 to-transparent">
                        <div className="w-2/3 border-r border-[#1e2235] bg-[#0b0d14]/50 flex items-center px-6 gap-6 relative overflow-hidden">
                            {/* Main TV Global Animated Logo */}
                            <div className="shrink-0"><AnimatedGlobeLogo /></div>
                            <div className="flex flex-col min-w-0">
                                <h3 className="font-black text-white text-base md:text-xl uppercase tracking-tighter leading-none truncate">
                                    ROUTIX TV Live Global
                                </h3>
                                <span className="text-[9px] text-blue-400 font-bold uppercase tracking-[0.3em] mt-1.5 flex items-center gap-2 opacity-70 truncate">
                                    {activeChannel ? `Live Node: ${activeChannel.name}` : 'Orbital Satellite Feed Sync v4.5'}
                                </span>
                            </div>
                        </div>
                        <div className="w-1/3 bg-[#0b0d14]/50 flex items-center px-6">
                            <div className="w-full">
                                <label className="text-[8px] font-black text-gray-500 uppercase tracking-widest block mb-1.5">Country Hubs</label>
                                <div className="relative group">
                                    <select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)} className="bg-[#151720] text-[10px] text-white border border-[#333] rounded-xl px-4 py-2 w-full outline-none font-black shadow-inner appearance-none cursor-pointer group-hover:border-terminal-accent transition-colors">
                                        {regions.map(r => <option key={r} value={r}>{r === 'All' ? 'GLOBAL NETWORK' : r.toUpperCase()}</option>)}
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 group-hover:text-terminal-accent transition-colors">
                                        <ChevronDown size={14} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex-1 flex min-h-0 relative">
                        <div className={`transition-all duration-700 h-full bg-black relative min-h-0 ${isTheater ? 'w-full' : 'w-[75%]'}`}>
                            {activeChannel ? (
                                <LiveStreamPlayer 
                                    url={activeChannel.streamUrl} 
                                    fallbackUrl={activeChannel.fallbackUrl} 
                                    onMinimize={handleMinimize}
                                    isTheater={isTheater}
                                />
                            ) : (
                                <EarthIdleScreen />
                            )}
                        </div>
                        <div className={`transition-all duration-700 bg-[#0f111a] flex flex-col min-h-0 border-l border-[#1e2235] ${isTheater ? 'w-0 opacity-0 translate-x-full overflow-hidden' : 'w-[25%] opacity-100'}`}>
                            <div className="p-3 bg-[#1a1e2e] border-b border-[#1e2235] text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-between">
                                <span>Global Directory</span>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setIsTheater(true)} className="p-1 hover:text-terminal-accent transition-colors"><Maximize size={10}/></button>
                                    <Radio size={10} className="text-red-500 animate-pulse" />
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto custom-scrollbar p-1.5 space-y-1.5 bg-[#050508]/30">
                                {filteredChannels.map(ch => (
                                    <button key={ch.id} onClick={() => handleChannelSelect(ch)} className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-all border ${activeChannel?.id === ch.id ? 'bg-[#1e2235] border-terminal-accent/40 shadow-xl' : 'border-transparent hover:bg-white/5 opacity-80 hover:opacity-100 hover:scale-[1.02]'}`}>
                                        <div className="w-10 h-6 rounded bg-white p-0.5 shrink-0 overflow-hidden shadow-lg"><img src={ch.logo} className="w-full h-full object-contain" alt={ch.name} /></div>
                                        <div className="text-left truncate flex-1 min-w-0">
                                            <div className="text-[10px] font-black text-white truncate leading-none uppercase">{ch.name}</div>
                                            <div className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mt-1 flex items-center gap-1.5">
                                                <span>{getFlag(ch.lang)}</span>
                                                <span>{ch.lang}</span>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                            <div className="p-4 border-t border-[#1e2235] bg-black/20">
                                <button 
                                    onClick={() => handleMinimize()}
                                    className="w-full py-2 bg-terminal-accent/10 border border-terminal-accent/30 text-terminal-accent rounded-lg text-[9px] font-black uppercase hover:bg-terminal-accent hover:text-black transition-all shadow-md active:scale-95"
                                >
                                    Reset Satellite Feed
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-16 bg-black border-t border-[#1e2235] flex overflow-x-auto no-scrollbar shrink-0 shadow-inner">
                        {liveTickers.map((t, i) => (
                            <div key={i} className={`min-w-[140px] border-r border-[#1e2235] flex flex-col justify-center px-4 transition-colors ${t.flash} bg-gradient-to-b from-transparent to-white/5`}>
                                <div className="flex justify-between items-center mb-0.5">
                                    <span className="text-[9px] font-black text-terminal-accent tracking-widest uppercase">{t.name}</span>
                                    <span className={`text-[9px] font-black ${t.chg >= 0 ? 'text-green-500' : 'text-red-500'}`}>{t.pct > 0 ? '+' : ''}{t.pct.toFixed(2)}%</span>
                                </div>
                                <div className="text-white font-mono font-black text-xs tracking-tighter">{t.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-4 grid grid-rows-2 gap-4 h-full overflow-hidden min-h-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 min-h-0">
                        <InstitutionalDepth />
                        <div className="bg-[#0f111a] border border-[#1e2235] rounded-2xl p-5 flex flex-col overflow-hidden shadow-xl">
                            <h3 className="text-xs font-black text-white uppercase mb-4 flex items-center gap-3 tracking-widest"><Map size={18} className="text-purple-500"/> Market Heatmap</h3>
                            <div className="flex-1 grid grid-cols-3 gap-2">
                                {['NVDA', 'TSLA', 'AMD', 'AAPL', 'MSFT', 'META'].map(s => (
                                    <div key={s} className="bg-green-600/40 border border-green-500/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-green-600/60 transition-all shadow-lg group">
                                        <div className="text-sm font-black text-white group-hover:scale-110 transition-transform">{s}</div>
                                        <div className="text-[8px] font-bold text-green-400 mt-1">+2.4%</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="bg-[#0f111a] border border-[#1e2235] rounded-2xl flex flex-col min-h-0 shadow-2xl overflow-hidden">
                        <div className="p-4 border-b border-[#1e2235] bg-[#1a1e2e]/50 flex justify-between items-center shrink-0">
                            <span className="text-xs font-black text-white flex items-center gap-3 uppercase tracking-widest"><Target size={16} className="text-terminal-accent" /> Live Alpha Signals</span>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div><span className="text-[9px] font-black text-green-500">REALTIME</span></div>
                        </div>
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-0 bg-[#050508]/40">
                            {[
                                { sym: 'XAUUSD', action: 'BUY', entry: 2180.50, pnl: '+45 pips', time: '2m', status: 'ACTIVE' },
                                { sym: 'BTCUSD', action: 'BUY', entry: 69420, pnl: '+550 pts', time: '15m', status: 'ACTIVE' },
                                { sym: 'EURUSD', action: 'SELL', entry: 1.0850, pnl: '+12 pips', time: '42m', status: 'ACTIVE' },
                                { sym: 'USOIL', action: 'BUY', entry: 82.40, pnl: '0 pts', time: '1h', status: 'PENDING' },
                                { sym: 'NVDA', action: 'BUY', entry: 890.45, pnl: '+8.2%', time: '1h', status: 'ACTIVE' },
                            ].map((s, i) => (
                                <div key={i} onClick={() => onShowSignal?.({ symbol: s.sym, action: s.action as any, confidence: 90, entryZone: s.entry.toString(), tp1: '', tp2: '', tp3: '', stopLoss: '', reasoning: '', timeframe: 'H1' })} className="flex items-center justify-between p-4 border-b border-[#1e2235] hover:bg-[#151720] cursor-pointer transition-all relative pl-6 group">
                                    <div className={`absolute left-0 top-2 bottom-2 w-1 rounded-r-full shadow-lg ${s.status === 'ACTIVE' ? 'bg-green-500 shadow-green-500/20' : 'bg-yellow-500 shadow-yellow-500/20'}`}></div>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-[1rem] flex items-center justify-center font-black text-xs border shadow-lg transition-transform group-hover:scale-105 ${s.action === 'BUY' ? 'bg-green-900/30 text-green-400 border-green-500/30' : 'bg-red-900/30 text-red-400 border-red-500/30'}`}>{s.action}</div>
                                        <div className="text-left">
                                            <div className="text-sm font-black text-white leading-none uppercase tracking-tighter">{s.sym}</div>
                                            <div className="text-[10px] text-gray-500 font-bold mt-1.5 uppercase tracking-widest opacity-60">Entry: {s.entry}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-black text-green-500 tracking-tighter">{s.pnl}</div>
                                        <div className="text-[10px] text-gray-600 font-black uppercase mt-1.5">{s.time} AGO</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="shrink-0 h-24 border-t border-[#1e2235] bg-[#050508] relative z-40 shadow-[0_-15px_40px_rgba(0,0,0,0.5)]">
                <TopAnalysts3D />
            </div>
        </div>
    );
};