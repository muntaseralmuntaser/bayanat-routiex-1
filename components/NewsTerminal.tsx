import React, { useState, useEffect, useRef } from 'react';
import { 
    Newspaper, BrainCircuit, Search, RefreshCw, Globe, Activity, 
    CalendarDays, Filter, ChevronRight, Clock, Share2, Target, 
    Info, AlertTriangle, Bell, Mail, Shield, AlertCircle, 
    TrendingUp, TrendingDown, Zap, X, MapPin, CheckCircle, 
    Copy, Send, Twitter, MessageCircle, MoreVertical, Gauge,
    TrendingUpDown, Landmark, Sparkles, PlusCircle, ExternalLink
} from 'lucide-react';
import { analyzeNewsImpact, NewsAnalysisResult } from '../services/geminiService';

const ASSET_DATABASE = [
    { symbol: 'OANDA:XAUUSD', name: 'Gold Spot', type: 'Commodity' },
    { symbol: 'BINANCE:BTCUSDT', name: 'Bitcoin', type: 'Crypto' },
    { symbol: 'FX:EURUSD', name: 'Euro / USD', type: 'Forex' },
    { symbol: 'TVC:USOIL', name: 'Crude Oil', type: 'Commodity' },
    { symbol: 'FOREXCOM:SPXUSD', name: 'S&P 500', type: 'Index' },
    { symbol: 'FX:USDJPY', name: 'USD / JPY', type: 'Forex' },
    { symbol: 'NASDAQ:NVDA', name: 'NVIDIA Corp', type: 'Stock' },
    { symbol: 'NASDAQ:TSLA', name: 'Tesla Inc', type: 'Stock' },
    { symbol: 'BINANCE:SOLUSDT', name: 'Solana', type: 'Crypto' }
];

export const NewsTerminal: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeAsset, setActiveAsset] = useState(ASSET_DATABASE[0]);
    const [aiAnalysis, setAiAnalysis] = useState<NewsAnalysisResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    
    // Filters & Notifications
    const [showAlertPanel, setShowAlertPanel] = useState(false);
    const [notifMethod, setNotifMethod] = useState<'APP' | 'EMAIL' | 'BOTH'>('APP');
    const [alertTime, setAlertTime] = useState<string>('10'); 
    const [customTime, setCustomTime] = useState('');
    const [importanceFilter, setImportanceFilter] = useState<'all' | 'high'>('all');
    const [countryFilter, setCountryFilter] = useState('All');

    // Search Logic: Filter from DB or allow custom TV symbol entry
    const filteredDB = ASSET_DATABASE.filter(asset => 
        asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()) || 
        asset.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleRunAnalysis = async (targetAsset = activeAsset) => {
        setAiAnalysis(null);
        setIsAnalyzing(true);
        // Using the grounded intelligence scan via Gemini Service
        const result = await analyzeNewsImpact("Grounded Intelligence Scan", targetAsset.symbol);
        setAiAnalysis(result);
        setIsAnalyzing(false);
    };

    useEffect(() => {
        handleRunAnalysis(activeAsset);
    }, [activeAsset]);

    const selectAsset = (asset: { symbol: string, name: string }) => {
        setActiveAsset(asset as any);
        setSearchTerm('');
    };

    const handleCustomSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            const sym = searchTerm.toUpperCase();
            // If it's a known symbol in DB, select it, otherwise treat as custom TV symbol
            const found = ASSET_DATABASE.find(a => a.symbol.toUpperCase() === sym);
            if (found) {
                selectAsset(found);
            } else {
                selectAsset({ symbol: sym, name: sym.split(':').pop() || sym });
            }
        }
    };

    const handleShare = () => {
        if (!aiAnalysis) return;
        const text = `🔍 ROUTIEX INTELLI-TRADE: ${activeAsset.name}\n` +
                     `Sentiment: ${aiAnalysis.sentiment}\n` +
                     `BUY: ${aiAnalysis.buyAt} | SELL: ${aiAnalysis.sellAt}\n` +
                     `TP: ${aiAnalysis.tp1} | SL: ${aiAnalysis.sl}\n` +
                     `Intelligence: ${aiAnalysis.summary}`;
        navigator.clipboard.writeText(text);
        alert('Institutional Strategy Summary copied to clipboard!');
    };

    const handleScheduleAlert = () => {
        const finalTime = customTime || alertTime;
        alert(`ALARM ACTIVATED: ${notifMethod} alert for ${activeAsset.name}. You will be notified ${finalTime} minutes before events.`);
        setShowAlertPanel(false);
    };

    return (
        <div className="flex h-full bg-[#020617] text-white font-sans overflow-hidden p-3 gap-3">
            
            {/* LEFT SIDEBAR: GLOBAL INTELLIGENCE EXPLORER */}
            <div className="w-80 flex flex-col bg-[#0f111a] border border-[#1e2235] rounded-2xl overflow-hidden shadow-2xl shrink-0">
                <div className="p-5 bg-[#1a1e2e] border-b border-[#1e2235]">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-terminal-accent/10 rounded-xl">
                            <Search size={20} className="text-terminal-accent" />
                        </div>
                        <div>
                            <h2 className="font-black text-xs tracking-widest uppercase">Global Search</h2>
                            <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">TradingView Network</span>
                        </div>
                    </div>
                    <form onSubmit={handleCustomSearchSubmit} className="relative">
                        <input 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="SEARCH SYMBOL (e.g. BTCUSD)..." 
                            className="w-full bg-black border border-[#1e2235] rounded-xl py-3 px-4 text-[10px] text-white outline-none focus:border-terminal-accent font-black tracking-widest transition-all placeholder:text-gray-700" 
                        />
                        {searchTerm && (
                            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-terminal-accent hover:text-white transition-colors">
                                <PlusCircle size={18} />
                            </button>
                        )}
                    </form>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1 bg-[#050508]/40">
                    <div className="px-3 py-2 text-[9px] font-black text-gray-500 uppercase tracking-widest flex justify-between items-center">
                        <span>Intelligence Nodes</span>
                        <Filter size={10} />
                    </div>
                    
                    {searchTerm && !filteredDB.some(a => a.symbol.includes(searchTerm.toUpperCase())) && (
                        <div 
                            onClick={handleCustomSearchSubmit}
                            className="p-4 rounded-2xl cursor-pointer transition-all border border-terminal-accent/20 bg-terminal-accent/5 flex justify-between items-center group mb-2"
                        >
                            <div>
                                <div className="font-black text-xs text-white group-hover:text-terminal-accent">Search "{searchTerm.toUpperCase()}"</div>
                                <div className="text-[9px] text-terminal-accent font-mono mt-0.5">Activate TradingView Node</div>
                            </div>
                            <ChevronRight size={14} className="text-terminal-accent group-hover:translate-x-1 transition-transform" />
                        </div>
                    )}

                    {filteredDB.map((asset) => (
                        <div 
                            key={asset.symbol} 
                            onClick={() => selectAsset(asset)}
                            className={`p-4 rounded-2xl cursor-pointer transition-all border group flex justify-between items-center ${activeAsset.symbol === asset.symbol ? 'bg-[#1e2235] border-terminal-accent/30 shadow-lg' : 'border-transparent hover:bg-white/5'}`}
                        >
                            <div>
                                <div className="font-black text-xs group-hover:text-terminal-accent transition-colors">{asset.name}</div>
                                <div className="text-[9px] text-gray-500 font-mono mt-0.5">{asset.symbol}</div>
                            </div>
                            <ChevronRight size={14} className={`transition-transform ${activeAsset.symbol === asset.symbol ? 'text-terminal-accent translate-x-1' : 'text-gray-700'}`} />
                        </div>
                    ))}
                </div>
                
                {/* Regional Selection for Economic Events */}
                <div className="p-5 border-t border-[#1e2235] bg-[#0f111a] space-y-4">
                    <div>
                        <label className="text-[9px] font-black text-gray-500 uppercase block mb-2">Regional Market Focus</label>
                        <select 
                            value={countryFilter}
                            onChange={(e) => setCountryFilter(e.target.value)}
                            className="w-full bg-black border border-[#1e2235] rounded-lg p-2.5 text-[10px] font-black text-white outline-none focus:border-terminal-accent cursor-pointer appearance-none"
                        >
                            <option value="All">GLOBAL MARKETS</option>
                            <option value="USA">UNITED STATES</option>
                            <option value="EUR">EUROPEAN UNION</option>
                            <option value="UK">UNITED KINGDOM</option>
                            <option value="KSA">SAUDI ARABIA</option>
                            <option value="UAE">EMIRATES</option>
                        </select>
                    </div>
                    <div className="flex bg-black/40 p-1 rounded-xl border border-white/5 gap-1">
                        {['all', 'high'].map(type => (
                            <button 
                                key={type}
                                onClick={() => setImportanceFilter(type as any)}
                                className={`flex-1 py-2 text-[8px] font-black rounded-lg transition-all ${importanceFilter === type ? 'bg-[#1e2235] text-white shadow-lg' : 'text-gray-500'}`}
                            >
                                {type === 'high' ? 'HIGH IMPORTANCE' : 'ALL EVENTS'}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* CENTER: LIVE PRICES, TIMELINE & AI ANALYSIS */}
            <div className="flex-1 flex flex-col gap-3 min-w-0 overflow-y-auto no-scrollbar">
                
                {/* 1. Real-time Live Price & AI Sentiment Hub */}
                <div className="grid grid-cols-3 gap-3 shrink-0">
                    <div className="col-span-2 bg-[#0f111a] border border-[#1e2235] rounded-2xl p-4 flex items-center gap-6 relative overflow-hidden group shadow-xl min-h-[110px]">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Zap size={100} /></div>
                        <div className="w-14 h-14 bg-terminal-accent/10 border border-terminal-accent/20 rounded-2xl flex items-center justify-center text-terminal-accent shrink-0">
                            <BrainCircuit size={28} className={isAnalyzing ? 'animate-pulse' : ''} />
                        </div>
                        {isAnalyzing ? (
                            <div className="flex-1 space-y-2">
                                <div className="h-4 w-1/2 bg-[#1e2235] rounded animate-pulse"></div>
                                <div className="h-3 w-3/4 bg-[#1e2235] rounded animate-pulse"></div>
                            </div>
                        ) : aiAnalysis ? (
                            <div className="flex-1 min-w-0 animate-in fade-in slide-in-from-left-2">
                                <div className="flex items-center gap-3 mb-1">
                                    <span className={`text-[9px] font-black px-2 py-0.5 rounded shadow-lg uppercase ${aiAnalysis.sentiment === 'POSITIVE' ? 'bg-green-500 text-black' : aiAnalysis.sentiment === 'NEGATIVE' ? 'bg-red-500 text-white' : 'bg-blue-500'}`}>
                                        {aiAnalysis.sentiment} IMPACT
                                    </span>
                                    {aiAnalysis.isHighImportance && (
                                        <span className="text-[9px] font-black px-2 py-0.5 rounded bg-yellow-500 text-black flex items-center gap-1 animate-beacon">
                                            <Sparkles size={10}/> IMPORTANT
                                        </span>
                                    )}
                                </div>
                                <h3 className="font-black text-base uppercase tracking-tight text-white truncate">AI Pulse: {activeAsset.name}</h3>
                                <p className="text-[11px] text-gray-400 font-medium leading-relaxed italic line-clamp-1 mt-1 opacity-80">"{aiAnalysis.summary}"</p>
                                {/* Fix: MUST ALWAYS list the source URLs from grounding metadata in the UI */}
                                {aiAnalysis.sources && aiAnalysis.sources.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {aiAnalysis.sources.slice(0, 3).map((src, i) => (
                                            <a key={i} href={src.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-2 py-0.5 bg-terminal-accent/10 hover:bg-terminal-accent/20 border border-terminal-accent/20 rounded text-[8px] font-black text-terminal-accent transition-colors">
                                                <ExternalLink size={8}/> {src.title || 'Institutional Source'}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex-1 flex items-center gap-3 text-gray-500 italic text-xs font-bold">
                                <Activity size={16} className="animate-pulse" /> Calibrating Market Intelligence...
                            </div>
                        )}
                    </div>

                    <div className="bg-[#0f111a] border border-[#1e2235] rounded-2xl overflow-hidden shadow-xl group">
                         <div className="p-2 border-b border-white/5 bg-[#1a1e2e]/50 flex justify-between items-center px-4">
                             <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2"><Landmark size={12}/> Live Feed</span>
                             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                         </div>
                         <div className="h-20 w-full relative">
                            {/* Real Price Widget from TradingView */}
                            <TVMiniChartWidget symbol={activeAsset.symbol} />
                         </div>
                    </div>
                </div>

                {/* 2. News Schedule & Historical Timeline Chart */}
                <div className="grid grid-cols-1 gap-3 flex-1 min-h-0">
                    <div className="flex-1 bg-[#0f111a] border border-[#1e2235] rounded-3xl flex flex-col overflow-hidden relative shadow-2xl min-h-[400px]">
                        <div className="h-14 border-b border-[#1e2235] bg-[#1a1e2e]/80 backdrop-blur-md flex items-center justify-between px-6 z-10 shrink-0">
                            <div className="flex items-center gap-3">
                                <CalendarDays size={18} className="text-terminal-accent" />
                                <h3 className="font-black text-xs uppercase tracking-[0.2em]">Institutional News Schedule</h3>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-[9px] font-bold text-gray-500 uppercase flex items-center gap-4">
                                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_8px_#ef4444]"></div> HIGH IMPACT</div>
                                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-orange-400"></div> MEDIUM</div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 bg-black/20">
                            {/* Real Schedule from TradingView */}
                            <TVCalendarWidget importance={importanceFilter} country={countryFilter} />
                        </div>
                    </div>

                    <div className="h-48 bg-[#0f111a] border border-[#1e2235] rounded-2xl overflow-hidden shadow-xl shrink-0">
                         <div className="p-3 border-b border-white/5 bg-[#1a1e2e]/50 flex justify-between items-center">
                             <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><Clock size={12}/> Symbol Timeline Feed</span>
                             <button className="text-[9px] text-terminal-accent font-black hover:underline uppercase">Full Feed</button>
                         </div>
                         <div className="h-full">
                            {/* Symbol Specific News Timeline */}
                            <TVTimelineWidget symbol={activeAsset.symbol} />
                         </div>
                    </div>
                </div>
            </div>

            {/* RIGHT SIDEBAR: STRATEGY & ALERTS */}
            <div className="w-80 flex flex-col gap-3 shrink-0">
                
                {/* 1. NOTIFICATION COMMAND CENTER */}
                <div className={`bg-[#0f111a] border rounded-2xl p-5 shadow-2xl transition-all duration-300 flex flex-col shrink-0 ${showAlertPanel ? 'border-terminal-accent/40' : 'border-[#1e2235]'}`}>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${showAlertPanel ? 'text-terminal-accent' : 'text-gray-400'}`}>
                            <AlertCircle size={14} /> Alert Command
                        </h3>
                        <button onClick={() => setShowAlertPanel(!showAlertPanel)} className="text-gray-500 hover:text-white">
                            {showAlertPanel ? <X size={16}/> : <MoreVertical size={16}/>}
                        </button>
                    </div>

                    {showAlertPanel ? (
                        <div className="space-y-4 animate-in fade-in slide-in-from-top-1">
                            <div>
                                <label className="text-[9px] font-black text-gray-500 uppercase block mb-2">Delivery Logic</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button onClick={() => setNotifMethod('APP')} className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${notifMethod === 'APP' ? 'border-terminal-accent bg-terminal-accent/10 text-white' : 'border-[#2a2f45] bg-[#1a1e2e] text-gray-500'}`}>
                                        <Bell size={16} /> <span className="text-[8px] font-black uppercase">App Signal</span>
                                    </button>
                                    <button onClick={() => setNotifMethod('EMAIL')} className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${notifMethod === 'EMAIL' ? 'border-terminal-accent bg-terminal-accent/10 text-white' : 'border-[#2a2f45] bg-[#1a1e2e] text-gray-500'}`}>
                                        <Mail size={16} /> <span className="text-[8px] font-black uppercase">Email Direct</span>
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="text-[9px] font-black text-gray-500 uppercase block mb-2">Lead Time Trigger</label>
                                <div className="grid grid-cols-4 gap-2 mb-3">
                                    {['5', '10', '30', '60'].map(t => (
                                        <button 
                                            key={t}
                                            onClick={() => {setAlertTime(t); setCustomTime('');}}
                                            className={`py-2 rounded-lg text-[9px] font-bold ${alertTime === t && !customTime ? 'bg-terminal-accent text-black shadow-lg shadow-terminal-accent/20' : 'bg-[#1a1e2e] text-gray-400'}`}
                                        >
                                            {t === '60' ? '1H' : `${t}M`}
                                        </button>
                                    ))}
                                </div>
                                <input 
                                    type="number"
                                    value={customTime}
                                    onChange={(e) => {setCustomTime(e.target.value); setAlertTime('');}}
                                    placeholder="CUSTOM MINUTES..."
                                    className="w-full bg-black border border-[#1e2235] rounded-xl py-2 px-3 text-[10px] text-white outline-none focus:border-terminal-accent font-black placeholder:text-gray-700"
                                />
                            </div>

                            <button onClick={handleScheduleAlert} className="w-full py-4 bg-terminal-accent text-black font-black text-xs rounded-xl uppercase tracking-widest shadow-xl shadow-terminal-accent/20 hover:bg-white transition-all active:scale-95">
                                Activate Alarm
                            </button>
                        </div>
                    ) : (
                        <p className="text-[10px] text-gray-600 leading-relaxed font-bold">
                            Bridge v4.5 Node Linked. Monitoring {countryFilter === 'All' ? 'Global' : countryFilter} schedule for high-impact activity.
                        </p>
                    )}
                </div>

                {/* 2. STRATEGY COMMAND MENU (Stochastic 14,4,4) */}
                <div className="bg-[#0f111a] border border-[#1e2235] rounded-2xl p-5 shadow-xl flex-1 flex flex-col min-h-0">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <Target size={14} className="text-terminal-accent" /> Stochastic Strategy
                        </h3>
                        <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div><span className="text-[8px] font-black text-green-500 uppercase">Synced</span></div>
                    </div>
                    
                    {aiAnalysis ? (
                        <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-1">
                            
                            {/* Strength Analytics */}
                            <div className="space-y-3">
                                <div>
                                    <div className="flex justify-between text-[9px] font-black mb-1.5 uppercase">
                                        <span className="text-green-500">Bullish Power (Increase)</span>
                                        <span>{aiAnalysis.bullishRate}%</span>
                                    </div>
                                    <div className="h-1.5 bg-black rounded-full overflow-hidden border border-white/5">
                                        <div className="h-full bg-green-500 shadow-[0_0_10px_#22c55e]" style={{ width: `${aiAnalysis.bullishRate}%` }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[9px] font-black mb-1.5 uppercase">
                                        <span className="text-red-500">Bearish Power (Decrease)</span>
                                        <span>{aiAnalysis.bearishRate}%</span>
                                    </div>
                                    <div className="h-1.5 bg-black rounded-full overflow-hidden border border-white/5">
                                        <div className="h-full bg-red-500 shadow-[0_0_10px_#ef4444]" style={{ width: `${aiAnalysis.bearishRate}%` }}></div>
                                    </div>
                                </div>
                            </div>

                            {/* Entry Zone Analytics */}
                            <div className="grid grid-cols-1 gap-2">
                                <div className="p-3 bg-green-500/5 border border-green-500/10 rounded-xl relative group hover:bg-green-500/10 transition-colors">
                                    <div className="text-[8px] text-green-500 font-black uppercase mb-1">Buy Logic At</div>
                                    <div className="text-xl font-black text-white font-mono group-hover:scale-105 transition-transform">{aiAnalysis.buyAt}</div>
                                    <TrendingUp size={12} className="absolute top-2 right-2 text-green-500/40" />
                                </div>
                                <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl relative group hover:bg-red-500/10 transition-colors">
                                    <div className="text-[8px] text-red-500 font-black uppercase mb-1">Sell Logic At</div>
                                    <div className="text-xl font-black text-white font-mono group-hover:scale-105 transition-transform">{aiAnalysis.sellAt}</div>
                                    <TrendingDown size={12} className="absolute top-2 right-2 text-red-500/40" />
                                </div>
                            </div>

                            {/* Consolidation Analysis */}
                            <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-xl">
                                <div className="flex items-center gap-2 text-[8px] text-blue-500 font-black uppercase mb-1">
                                    <Info size={10} /> Neutral Dealing Zone
                                </div>
                                <div className="text-sm font-black text-white font-mono">{aiAnalysis.consolidationZone}</div>
                                <p className="text-[8px] text-gray-500 mt-1 font-bold italic">Wait for institutional breakout confirmed.</p>
                            </div>

                            {/* Target Map */}
                            <div className="pt-4 border-t border-white/5 space-y-2">
                                <div className="flex justify-between items-center p-2 rounded-lg bg-green-500/5 border border-green-500/10 hover:bg-green-500/20 transition-all">
                                    <span className="text-[9px] font-black text-green-500">PROFIT TARGET 🟢</span>
                                    <span className="text-xs font-black text-green-400 font-mono">{aiAnalysis.tp1}</span>
                                </div>
                                <div className="flex justify-between items-center p-2 rounded-lg bg-red-500/5 border border-red-500/10 hover:bg-red-500/20 transition-all">
                                    <span className="text-[9px] font-black text-red-500">HARD STOP LOSS 🔴</span>
                                    <span className="text-xs font-black text-red-400 font-mono">{aiAnalysis.sl}</span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-2">
                                <button onClick={handleShare} className="flex-1 py-2 bg-[#1e2235] border border-white/5 rounded-lg text-[9px] font-black uppercase text-gray-400 hover:text-white flex items-center justify-center gap-2">
                                    <Share2 size={12}/> Broadcast
                                </button>
                                <button onClick={() => handleRunAnalysis()} className="flex-1 py-2 bg-terminal-accent text-black rounded-lg text-[9px] font-black uppercase flex items-center justify-center gap-2 hover:bg-white transition-all shadow-lg active:scale-95">
                                    <RefreshCw size={12} className={isAnalyzing ? 'animate-spin' : ''}/> Re-Analyze
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center gap-3 opacity-20 italic text-center">
                            <RefreshCw size={32} className="animate-spin-slow" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Awaiting Command Node...</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- TV MINI CHART WIDGET ---

const TVMiniChartWidget: React.FC<{ symbol: string }> = ({ symbol }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.innerHTML = '';
            const script = document.createElement('script');
            script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
            script.async = true;
            script.type = 'text/javascript';
            script.innerHTML = JSON.stringify({
                "symbol": symbol,
                "width": "100%",
                "height": "100%",
                "locale": "en",
                "dateRange": "12M",
                "colorTheme": "dark",
                "isTransparent": true,
                "autosize": true,
                "largeChartUrl": ""
            });
            containerRef.current.appendChild(script);
        }
    }, [symbol]);

    return (
        <div className="tradingview-widget-container h-full w-full" ref={containerRef}>
            <div className="tradingview-widget-container__widget"></div>
        </div>
    );
};

// --- TV CALENDAR WIDGET ---

const TVCalendarWidget: React.FC<{ importance: 'all' | 'high', country: string }> = ({ importance, country }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.innerHTML = '';
            const script = document.createElement('script');
            script.src = "https://s3.tradingview.com/external-embedding/embed-widget-events.js";
            script.async = true;
            script.type = 'text/javascript';
            
            const currencyMap: any = {
                'All': 'USD,EUR,GBP,JPY,AUD,SAR,AED',
                'USA': 'USD',
                'EUR': 'EUR',
                'UK': 'GBP',
                'KSA': 'SAR',
                'UAE': 'AED'
            };

            script.innerHTML = JSON.stringify({
                "colorTheme": "dark",
                "isTransparent": true,
                "width": "100%",
                "height": "100%",
                "locale": "en",
                "importanceFilter": importance === 'high' ? "0" : "-1,0,1", 
                "currencyFilter": currencyMap[country] || currencyMap['All']
            });
            containerRef.current.appendChild(script);
        }
    }, [importance, country]);

    return (
        <div className="tradingview-widget-container h-full w-full" ref={containerRef}>
            <div className="tradingview-widget-container__widget"></div>
        </div>
    );
};

// --- TV TIMELINE WIDGET ---

const TVTimelineWidget: React.FC<{ symbol: string }> = ({ symbol }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.innerHTML = '';
            const script = document.createElement('script');
            script.src = "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
            script.async = true;
            script.type = 'text/javascript';
            script.innerHTML = JSON.stringify({
                "feedMode": "symbol",
                "symbol": symbol,
                "colorTheme": "dark",
                "isTransparent": true,
                "displayMode": "regular",
                "width": "100%",
                "height": "100%",
                "locale": "en"
            });
            containerRef.current.appendChild(script);
        }
    }, [symbol]);

    return (
        <div className="tradingview-widget-container h-full w-full" ref={containerRef}>
            <div className="tradingview-widget-container__widget"></div>
        </div>
    );
};