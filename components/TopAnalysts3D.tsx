import React, { useState, useEffect, useRef } from 'react';
import { FeaturedTrader } from '../types';
import { Users, ArrowRight, X, ShieldCheck, Activity, BarChart2, Copy } from 'lucide-react';

interface AnalystProfile extends FeaturedTrader {
    interest: 'GOLD' | 'FOREX' | 'STOCKS' | 'CRYPTO';
}

const MOCK_TRADERS: AnalystProfile[] = [
    { id: '1', name: 'Ahmed Al-Saud', rank: 1, style: 'SMC / Scalp', followers: 15200, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', winRate: 88, region: 'ME', isLive: true, activeSignal: { symbol: 'XAUUSD', type: 'BUY', pnl: 120, image: '' }, interest: 'GOLD' },
    { id: '2', name: 'Sarah J. Trading', rank: 2, style: 'Swing', followers: 12500, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', winRate: 82, region: 'EU', isLive: false, activeSignal: { symbol: 'GBPUSD', type: 'SELL', pnl: 40, image: '' }, interest: 'FOREX' },
    { id: '3', name: 'Tokyo Whale', rank: 3, style: 'Algorithmic', followers: 9800, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', winRate: 91, region: 'ASIA', isLive: true, activeSignal: { symbol: 'BTCUSD', type: 'BUY', pnl: 450, image: '' }, interest: 'CRYPTO' },
    { id: '4', name: 'Michael Ross', rank: 4, style: 'Price Action', followers: 8100, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80', winRate: 78, region: 'US', isLive: false, interest: 'STOCKS' },
    { id: '5', name: 'Elena Voronina', rank: 5, style: 'Macro', followers: 6200, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', winRate: 75, region: 'EU', isLive: true, interest: 'FOREX' },
    { id: '6', name: 'David Chen', rank: 6, style: 'Quant', followers: 5400, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80', winRate: 85, region: 'ASIA', isLive: false, interest: 'STOCKS' },
];

const getBorderAndShadow = (interest: string) => {
    switch (interest) {
        case 'GOLD': return 'border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]';
        case 'FOREX': return 'border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]';
        case 'STOCKS': return 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]';
        case 'CRYPTO': return 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]';
        default: return 'border-gray-500';
    }
};

const getTextColor = (interest: string) => {
    switch (interest) {
        case 'GOLD': return 'text-yellow-500';
        case 'FOREX': return 'text-blue-500';
        case 'STOCKS': return 'text-red-500';
        case 'CRYPTO': return 'text-green-500';
        default: return 'text-gray-500';
    }
};

const getInterestLabel = (interest: string) => {
    switch (interest) {
        case 'GOLD': return 'GOLD HUNTER';
        case 'FOREX': return 'FOREX SNIPER';
        case 'STOCKS': return 'WALL ST WOLF';
        case 'CRYPTO': return 'CRYPTO KING';
        default: return 'TRADER';
    }
};

export const TopAnalysts3D: React.FC = () => {
    const [selectedTrader, setSelectedTrader] = useState<FeaturedTrader | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Stop-and-Go Animation Logic
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let scrollAmount = 0;
        const cardWidth = 320; // Width of card + gap
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

        const interval = setInterval(() => {
            if (scrollContainer) {
                if (scrollAmount >= maxScroll) {
                    scrollAmount = 0;
                    scrollContainer.scrollTo({ left: 0, behavior: 'auto' });
                } else {
                    scrollAmount += cardWidth;
                    scrollContainer.scrollTo({ left: scrollAmount, behavior: 'smooth' });
                }
            }
        }, 3500);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="w-full h-24 relative overflow-hidden bg-[#050508] border-t border-[#1e2235] flex items-center z-50">
                <div 
                    ref={scrollRef}
                    className="flex gap-6 px-6 items-center h-full overflow-x-hidden no-scrollbar w-full"
                    style={{ scrollBehavior: 'smooth' }}
                >
                    {[...MOCK_TRADERS, ...MOCK_TRADERS, ...MOCK_TRADERS].map((trader, i) => (
                        <div 
                            key={`${trader.id}-${i}`}
                            onClick={() => setSelectedTrader(trader)}
                            className="group relative w-72 h-16 bg-[#0f111a] rounded-xl p-2.5 cursor-pointer transition-all duration-300 hover:scale-105 shrink-0 hover:bg-[#1a1e2e] border border-transparent hover:border-terminal-border mt-1"
                        >
                            <div className={`absolute inset-0 rounded-xl border-2 ${getBorderAndShadow(trader.interest)} opacity-60 group-hover:opacity-100 animate-pulse`}></div>

                            <div className={`
                                absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest bg-[#0f111a] border z-20 shadow-md
                                ${getBorderAndShadow(trader.interest)} ${getTextColor(trader.interest)}
                            `}>
                                {getInterestLabel(trader.interest)}
                            </div>

                            <div className="relative z-10 flex items-center gap-3 h-full w-full">
                                <div className="relative shrink-0 ml-1">
                                    <img src={trader.avatar} className="w-10 h-10 rounded-full border border-[#1e2235] group-hover:border-white object-cover" />
                                    {trader.isLive && (
                                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-red-600 border border-[#0f111a] rounded-full animate-pulse"></div>
                                    )}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-white text-[11px] truncate flex items-center gap-1.5">
                                        {trader.name}
                                        {trader.isLive && <span className="text-[7px] bg-red-600 text-white px-1 py-0.5 rounded font-black">LIVE</span>}
                                    </h4>
                                    <div className="flex items-center gap-1.5 text-[9px] text-gray-500 mt-0.5">
                                        <span className={`${getTextColor(trader.interest)} font-bold`}>{trader.winRate}% WR</span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1"><Users size={8}/> {(trader.followers/1000).toFixed(1)}k</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedTrader && (
                <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in zoom-in-95 duration-200">
                    <div className="bg-[#0f111a] border border-[#1e2235] rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
                        <div className="h-24 bg-gradient-to-r from-blue-900/40 to-terminal-accent/20 relative">
                            <button onClick={() => setSelectedTrader(null)} className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full backdrop-blur-md transition-colors">
                                <X size={18} />
                            </button>
                        </div>
                        <div className="px-6 relative -mt-10 mb-6 text-center">
                            <div className="relative inline-block">
                                <img src={selectedTrader.avatar} className="w-20 h-20 rounded-full border-4 border-[#0f111a] shadow-xl object-cover" />
                                {selectedTrader.isLive && (
                                    <div className="absolute bottom-0 right-0 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-[#0f111a] animate-pulse">LIVE</div>
                                )}
                            </div>
                            <h2 className="text-xl font-black text-white mt-2 flex items-center justify-center gap-2">{selectedTrader.name} <ShieldCheck size={16} className="text-terminal-accent" /></h2>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{selectedTrader.style} Specialist</p>
                        </div>
                        <div className="grid grid-cols-3 gap-2 px-6 mb-6">
                            <div className="bg-[#1a1e2e] p-3 rounded-xl text-center border border-[#2a2f45]">
                                <div className="text-[10px] text-gray-500 uppercase font-bold">Win Rate</div>
                                <div className="text-lg font-black text-green-500">{selectedTrader.winRate}%</div>
                            </div>
                            <div className="bg-[#1a1e2e] p-3 rounded-xl text-center border border-[#2a2f45]">
                                <div className="text-[10px] text-gray-500 uppercase font-bold">Followers</div>
                                <div className="text-lg font-black text-white">{(selectedTrader.followers/1000).toFixed(1)}k</div>
                            </div>
                            <div className="bg-[#1a1e2e] p-3 rounded-xl text-center border border-[#2a2f45]">
                                <div className="text-[10px] text-gray-500 uppercase font-bold">Risk Score</div>
                                <div className="text-lg font-black text-yellow-500">Low</div>
                            </div>
                        </div>
                        <div className="p-4 bg-[#0a0a0a] border-t border-[#1e2235] flex gap-3">
                            <button className="flex-1 py-3 bg-[#1e2235] hover:bg-[#2a2f45] text-white rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-colors">
                                <BarChart2 size={16} /> View Stats
                            </button>
                            <button className="flex-1 py-3 bg-terminal-accent hover:bg-white text-black rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-lg shadow-terminal-accent/20">
                                <Copy size={16} /> Copy Trades
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};