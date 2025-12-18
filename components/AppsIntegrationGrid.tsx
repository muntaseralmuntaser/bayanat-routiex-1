import React, { useState, useEffect } from 'react';
import { LanguageCode, IntegrationApp } from '../types';
import { getTranslation } from '../utils/translations';
import { Check, Plus, Search, Link2, Youtube, Twitter, MessageCircle, Globe, DollarSign, BarChart3, Wallet, Cpu, Cloud, ShoppingCart, Server, Shield, CreditCard, RefreshCw, Activity, Zap } from 'lucide-react';

interface Props {
    lang: LanguageCode;
}

// Helper to generate mock data with professional sync info
const generateApps = (): IntegrationApp[] => {
    const base: IntegrationApp[] = [
        { id: 'mt4', name: 'MetaTrader 4', category: 'Trading', icon: BarChart3, connected: true, description: 'Classic Forex Terminal via Routiex FIX Bridge.', lastSync: '2m ago' },
        { id: 'mt5', name: 'MetaTrader 5', category: 'Trading', icon: BarChart3, connected: true, description: 'Multi-asset Platform direct cloud synchronization.', lastSync: '1m ago' },
        { id: 'ctrader', name: 'cTrader', category: 'Trading', icon: BarChart3, connected: false, description: 'Direct STP Access broker integration.' },
        { id: 'tv', name: 'TradingView', category: 'Tools', icon: Globe, connected: true, description: 'Advanced Charting via Official Webhook API.', lastSync: 'Just now' },
        { id: 'binance', name: 'Binance', category: 'Crypto', icon: DollarSign, connected: true, description: 'Leading Crypto Exchange API V3.', lastSync: '5s ago' },
        { id: 'coinbase', name: 'Coinbase', category: 'Crypto', icon: Wallet, connected: false, description: 'Secure Crypto Wallet auth bridge.' },
        { id: 'telegram', name: 'Telegram', category: 'Social', icon: MessageCircle, connected: true, description: 'Signal Broadcast Bot Integration.', lastSync: '3h ago' },
        { id: 'discord', name: 'Discord', category: 'Social', icon: MessageCircle, connected: false, description: 'Community Hub webhook bridge.' },
        { id: 'twitter', name: 'X (Twitter)', category: 'Social', icon: Twitter, connected: true, description: 'Alpha News Feed real-time sync.', lastSync: '1m ago' },
        { id: 'youtube', name: 'YouTube', category: 'Social', icon: Youtube, connected: true, description: 'Live Streaming RTMP Integration.', lastSync: '1d ago' },
        { id: 'gemini', name: 'Google Gemini', category: 'AI', icon: Cpu, connected: true, description: 'Deep Learning Strategy Engine.', lastSync: 'Just now' },
        { id: 'stripe', name: 'Stripe', category: 'Payment', icon: CreditCard, connected: true, description: 'Subscription Billing Gateway.', lastSync: 'Just now' },
        { id: 'vps', name: 'ForexVPS', category: 'Tools', icon: Server, connected: true, description: 'Ultra-low latency London execution node.', lastSync: 'Stable' },
    ];

    return base;
};

export const AppsIntegrationGrid: React.FC<Props> = ({ lang }) => {
    const t = (key: string) => getTranslation(lang, key);
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [apps, setApps] = useState(generateApps());
    const [isSyncing, setIsSyncing] = useState(false);

    const categories = ['All', 'Trading', 'Social', 'Tools', 'Crypto', 'AI', 'Payment', 'Cloud'];
    
    const handleSyncAll = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
            setApps(prev => prev.map(a => a.connected ? { ...a, lastSync: 'Just now' } : a));
        }, 2000);
    };

    const toggleApp = (id: string) => {
        setApps(apps.map(app => app.id === id ? { ...app, connected: !app.connected, lastSync: !app.connected ? 'Just now' : undefined } : app));
    };

    const filteredApps = apps.filter(app => {
        const matchesFilter = filter === 'All' || app.category === filter;
        const matchesSearch = app.name.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="bg-[#0f111a] border border-[#1e2235] rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-20 bg-terminal-accent/5 blur-[100px] pointer-events-none"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl font-black text-white flex items-center gap-4 uppercase tracking-tighter italic">
                        <Zap size={32} className="text-terminal-accent animate-pulse" />
                        Professional Integrations
                    </h2>
                    <p className="text-xs text-gray-500 mt-2 font-bold uppercase tracking-widest">
                        Status: <span className="text-green-500">LIVE BRIDGE ACTIVE</span> • {apps.filter(a => a.connected).length}/{apps.length} NODES CONNECTED
                    </p>
                </div>
                <div className="flex gap-4 relative z-10">
                    <div className="relative">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="SEARCH APP REPOSITORY..." 
                            className="bg-black border border-[#1e2235] rounded-2xl py-3 pl-11 pr-4 text-[10px] font-black text-white focus:border-terminal-accent outline-none w-64 tracking-widest" 
                        />
                    </div>
                    <button 
                        onClick={handleSyncAll}
                        className="bg-terminal-accent text-black px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all flex items-center gap-3 shadow-[0_10px_30px_rgba(14,165,233,0.3)] active:scale-95"
                    >
                        {isSyncing ? <RefreshCw className="animate-spin" size={16} /> : <Activity size={16} />}
                        Sync Gateway
                    </button>
                </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar no-scrollbar">
                {categories.map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                            filter === cat 
                            ? 'bg-terminal-accent text-black border-terminal-accent shadow-lg' 
                            : 'bg-[#0f111a] text-gray-500 border-[#1e2235] hover:text-white'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto custom-scrollbar pb-10 pr-2">
                {filteredApps.map(app => (
                    <div key={app.id} className={`bg-[#0f111a] border rounded-[2rem] p-6 transition-all group relative flex flex-col min-h-[220px] hover:scale-[1.02] hover:border-white/10 ${app.connected ? 'border-terminal-accent/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)]' : 'border-[#1e2235] opacity-60'}`}>
                        {app.connected && (
                            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">LIVE</span>
                            </div>
                        )}
                        
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl shrink-0 transition-transform group-hover:scale-110 ${app.connected ? 'bg-white text-black' : 'bg-[#1e2235] text-gray-600'}`}>
                                <app.icon size={28} />
                            </div>
                            <div className="min-w-0">
                                <h3 className="font-black text-sm text-white truncate uppercase tracking-tighter italic">{app.name}</h3>
                                <span className="text-[8px] font-black text-gray-500 bg-[#1e2235] px-2 py-0.5 rounded uppercase tracking-widest">{app.category}</span>
                            </div>
                        </div>
                        
                        <p className="text-[10px] text-gray-500 leading-relaxed flex-1 font-medium">{app.description}</p>
                        
                        <div className="mt-6 pt-4 border-t border-white/5 flex flex-col gap-4">
                            {app.connected && (
                                <div className="flex justify-between items-center text-[8px] font-bold text-gray-600 uppercase tracking-widest">
                                    <span>Last Data Sync:</span>
                                    <span className="text-white font-mono">{app.lastSync}</span>
                                </div>
                            )}
                            <button 
                                onClick={() => toggleApp(app.id)}
                                className={`w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${
                                    app.connected 
                                    ? 'bg-[#1e2235] text-gray-400 hover:bg-red-600/10 hover:text-red-500 border border-transparent hover:border-red-500/20' 
                                    : 'bg-terminal-accent/10 text-terminal-accent border border-terminal-accent/20 hover:bg-terminal-accent hover:text-black shadow-lg shadow-terminal-accent/5'
                                }`}
                            >
                                {app.connected ? 'Disconnect Node' : 'Initialize Bridge'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};