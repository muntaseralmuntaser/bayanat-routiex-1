import React, { useState, useEffect } from 'react';
import { UserProfile, MarketplaceItem, UserSession, SystemAppConfig, AppNotification } from '../types';
import { 
    Users, Activity, DollarSign, Shield, Ban, Lock, Unlock, 
    Search, MoreVertical, Trash2, PlayCircle, StopCircle, 
    MessageSquare, Settings, Bell, LogOut, CheckCircle, AlertTriangle, ShoppingBag, FileText, XCircle,
    LayoutGrid, Eye, Monitor, Globe, Server, CreditCard, Key, Database, Zap, ArrowRight, Smartphone, Terminal,
    Layers, Cpu, Radio, Newspaper, Wallet, GraduationCap, Trophy, Grid, RefreshCw, Home, BarChart2, Rabbit, Video, MonitorPlay,
    Cloud, Filter, Maximize2, Mail, Send, CheckSquare, Plus, ExternalLink, Megaphone, UserMinus, UserCheck, MailQuestion, CreditCard as CardIcon
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

interface Props {
    onLogout: () => void;
    onEnterUserMode: () => void;
    users: UserProfile[];
    setUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
    marketItems: MarketplaceItem[];
    setMarketItems: React.Dispatch<React.SetStateAction<MarketplaceItem[]>>;
    appConfigs: SystemAppConfig[];
    onToggleApp: (id: string) => void;
    notifications: AppNotification[];
    setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
}

const REVENUE_DATA = [
    { name: 'Mon', val: 12000 }, { name: 'Tue', val: 15000 }, { name: 'Wed', val: 14000 }, 
    { name: 'Thu', val: 18000 }, { name: 'Fri', val: 22000 }, { name: 'Sat', val: 25000 }, { name: 'Sun', val: 21000 }
];

export const AdminPanel: React.FC<Props> = ({ 
    onLogout, onEnterUserMode, users, setUsers, 
    marketItems, setMarketItems, appConfigs, onToggleApp, 
    notifications, setNotifications 
}) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'apps' | 'finance' | 'broadcast'>('overview');
    const [serverLoad, setServerLoad] = useState(12);
    
    // Broadcast State
    const [broadcastMsg, setBroadcastMsg] = useState('');
    const [broadcastTarget, setBroadcastTarget] = useState<'ALL' | 'PAID' | 'UNPAID'>('ALL');

    useEffect(() => {
        const interval = setInterval(() => {
            setServerLoad(prev => Math.max(8, Math.min(45, prev + (Math.random() - 0.5) * 5)));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const iconMap: Record<string, any> = {
        'Home': Home, 'BarChart2': BarChart2, 'Newspaper': Newspaper, 'Rabbit': Rabbit, 
        'Video': Video, 'Radio': Radio, 'Trophy': Trophy, 'Wallet': Wallet, 
        'Users': Users, 'ShoppingBag': ShoppingBag, 'GraduationCap': GraduationCap, 
        'Grid': Grid, 'MonitorPlay': MonitorPlay
    };

    const toggleUserBlock = (id: string) => {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'banned' ? 'active' : 'banned' } : u));
    };

    const togglePaymentStatus = (id: string) => {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, isPaid: !u.isPaid } : u));
    };

    const handleSendBroadcast = () => {
        if (!broadcastMsg.trim()) return;
        
        // Simulating email and in-app broadcast
        const targets = users.filter(u => {
            if (broadcastTarget === 'ALL') return true;
            if (broadcastTarget === 'PAID') return u.isPaid;
            if (broadcastTarget === 'UNPAID') return !u.isPaid;
            return true;
        });

        const newNotif: AppNotification = {
            id: Date.now().toString(),
            title: 'System Broadcast',
            message: broadcastMsg,
            time: 'Now',
            type: 'warning',
            read: false
        };

        setNotifications(prev => [newNotif, ...prev]);
        alert(`Broadcast sent to ${targets.length} users successfully via Email and Push.`);
        setBroadcastMsg('');
    };

    const planDistribution = [
        { name: 'Paid Users', value: users.filter(u => u.isPaid).length, color: '#10b981' },
        { name: 'Unpaid Users', value: users.filter(u => !u.isPaid).length, color: '#64748b' }
    ];

    return (
        <div className="flex h-screen bg-[#020617] text-white font-sans overflow-hidden">
            
            {/* Sidebar C-Panel */}
            <div className="w-80 bg-[#0f111a] border-r border-white/5 flex flex-col shrink-0">
                <div className="p-8 border-b border-white/5 bg-gradient-to-br from-red-600/10 to-transparent">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                            <Shield size={26} className="text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-black tracking-tighter text-white uppercase italic leading-none">C-PANEL</h1>
                            <p className="text-[9px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1.5">Site Management v4.5</p>
                        </div>
                    </div>
                </div>
                
                <nav className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-1">
                    <SectionLabel label="Master Control" />
                    <NavBtn active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={Activity} label="System Health" />
                    <NavBtn active={activeTab === 'users'} onClick={() => setActiveTab('users')} icon={Users} label="User Database" />
                    <NavBtn active={activeTab === 'apps'} onClick={() => setActiveTab('apps')} icon={Grid} label="App Management" />
                    
                    <SectionLabel label="Operations" mt="mt-6" />
                    <NavBtn active={activeTab === 'broadcast'} onClick={() => setActiveTab('broadcast')} icon={Megaphone} label="Site Broadcast" />
                    <NavBtn active={activeTab === 'finance'} onClick={() => setActiveTab('finance')} icon={DollarSign} label="Subscribers" />
                </nav>

                <div className="p-6 border-t border-white/5 space-y-3 bg-black/20">
                    <button 
                        onClick={onEnterUserMode}
                        className="w-full flex items-center justify-center gap-3 px-5 py-4 bg-terminal-accent text-black font-black rounded-2xl hover:bg-white transition-all shadow-[0_10px_30px_rgba(14,165,233,0.2)] text-xs uppercase tracking-widest"
                    >
                        <Eye size={16} /> Dashboard
                    </button>
                    <button onClick={onLogout} className="w-full flex items-center justify-center gap-3 px-5 py-4 text-gray-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all text-xs font-bold uppercase tracking-widest">
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col bg-[#050508]/60 overflow-hidden relative">
                <header className="h-20 border-b border-white/5 bg-[#0f111a]/80 backdrop-blur-2xl flex items-center justify-between px-10 shrink-0 sticky top-0 z-50">
                    <div className="flex items-center gap-6">
                        <div className="p-2 bg-[#1a1e2e] rounded-xl border border-white/5">
                            <LayoutGrid size={22} className="text-terminal-accent" />
                        </div>
                        <h2 className="text-base font-black uppercase tracking-[0.3em] text-white">Console: {activeTab.toUpperCase()}</h2>
                    </div>
                    
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-5 border-r border-white/5 pr-8">
                            <div className="text-right">
                                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Core CPU</div>
                                <div className={`text-xs font-black mt-1 ${serverLoad > 30 ? 'text-yellow-500' : 'text-green-500'}`}>{serverLoad.toFixed(1)}% Usage</div>
                            </div>
                            <div className="w-16 h-2 bg-gray-900 rounded-full overflow-hidden border border-white/5">
                                <div className={`h-full transition-all duration-1000 ${serverLoad > 30 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${serverLoad}%` }}></div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 bg-red-600 rounded-2xl flex items-center justify-center font-black text-white shadow-xl text-lg border border-white/10">S</div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto custom-scrollbar p-10">
                    
                    {/* --- TAB: OVERVIEW --- */}
                    {activeTab === 'overview' && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                <AdminStatCard label="Total Users" value={users.length} change="+12" icon={Users} color="text-blue-500" />
                                <AdminStatCard label="Active Subs" value={users.filter(u => u.isPaid).length} change="+5" icon={DollarSign} color="text-green-500" />
                                <AdminStatCard label="API Nodes" value={appConfigs.length} change="Healthy" icon={Zap} color="text-terminal-accent" />
                                <AdminStatCard label="SLA Status" value="99.99%" change="Optimal" icon={Activity} color="text-yellow-500" />
                            </div>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 h-96 flex flex-col relative overflow-hidden group shadow-2xl">
                                    <h3 className="text-[11px] font-black text-gray-500 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">Revenue Projection</h3>
                                    <div className="flex-1">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={REVENUE_DATA}>
                                                <Area type="monotone" dataKey="val" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.1} />
                                                <Tooltip contentStyle={{backgroundColor: '#000', border: '1px solid #333'}} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 h-96 flex flex-col shadow-2xl">
                                    <h3 className="text-[11px] font-black text-gray-500 uppercase tracking-[0.3em] mb-8">Subscriber Tier Matrix</h3>
                                    <div className="flex-1 flex items-center justify-center">
                                        <div className="w-1/2 h-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie data={planDistribution} innerRadius={60} outerRadius={80} dataKey="value" stroke="none">
                                                        {planDistribution.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                                                    </Pie>
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className="w-1/2 space-y-4 pr-10">
                                            {planDistribution.map(p => (
                                                <div key={p.name} className="flex items-center gap-4">
                                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }}></div>
                                                    <div className="text-xs font-black text-white uppercase">{p.name}: {p.value}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- TAB: USER DATABASE (BLOCK/MANAGE) --- */}
                    {activeTab === 'users' && (
                        <div className="bg-[#0f111a] border border-white/5 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in">
                            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-black/20">
                                <h3 className="font-black text-sm uppercase tracking-[0.3em]">Institutional User Nodes</h3>
                                <div className="flex gap-4">
                                    <div className="relative">
                                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input placeholder="SEARCH DATABASE..." className="bg-black border border-white/5 rounded-xl py-2 pl-9 pr-4 text-[10px] font-bold text-white outline-none focus:border-terminal-accent w-64" />
                                    </div>
                                </div>
                            </div>
                            <table className="w-full text-left">
                                <thead className="bg-[#050508] text-[10px] uppercase text-gray-500 font-black tracking-widest">
                                    <tr>
                                        <th className="p-6">Node / Identity</th>
                                        <th className="p-6">Subscription</th>
                                        <th className="p-6">Payment Status</th>
                                        <th className="p-6">Connectivity</th>
                                        <th className="p-6 text-right">Protocol</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {users.map(user => (
                                        <tr key={user.id} className="hover:bg-white/5 transition-all group">
                                            <td className="p-6">
                                                <div>
                                                    <div className="font-black text-white text-sm uppercase">{user.name}</div>
                                                    <div className="text-[10px] text-gray-500">{user.email}</div>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase bg-blue-500/10 text-blue-500`}>{user.plan} Tier</span>
                                            </td>
                                            <td className="p-6">
                                                <div onClick={() => togglePaymentStatus(user.id)} className={`inline-flex items-center gap-2 text-[10px] font-black uppercase cursor-pointer transition-all hover:scale-105 ${user.isPaid ? 'text-green-500' : 'text-gray-500'}`}>
                                                    {user.isPaid ? <UserCheck size={14} /> : <UserMinus size={14} />}
                                                    {user.isPaid ? 'PAID SUBSCRIBER' : 'UNPAID'}
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <div className={`flex items-center gap-2 text-[10px] font-black uppercase ${user.status === 'active' ? 'text-green-500' : 'text-red-500'}`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                                                    {user.status}
                                                </div>
                                            </td>
                                            <td className="p-6 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={() => toggleUserBlock(user.id)} className={`p-2 rounded-lg border transition-all ${user.status === 'active' ? 'border-red-900/20 text-red-500 hover:bg-red-600 hover:text-white' : 'border-green-900/20 text-green-500 hover:bg-green-600 hover:text-white'}`} title={user.status === 'active' ? 'Block User' : 'Enable User'}>
                                                        {user.status === 'active' ? <Ban size={16}/> : <CheckSquare size={16}/>}
                                                    </button>
                                                    <button className="p-2 border border-white/5 text-gray-500 hover:text-white rounded-lg"><MailQuestion size={16}/></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* --- TAB: APP MANAGEMENT (SHOW/HIDE) --- */}
                    {activeTab === 'apps' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in">
                            {appConfigs.map(app => {
                                const IconComponent = iconMap[app.icon] || Grid;
                                return (
                                    <div key={app.id} className={`bg-[#0f111a] border rounded-[2.5rem] p-10 transition-all relative overflow-hidden group ${app.isEnabled ? 'border-terminal-accent/20 shadow-2xl' : 'border-red-900/20 opacity-50 shadow-none'}`}>
                                        <div className="flex items-center justify-between mb-8">
                                            <div className={`p-4 rounded-2xl ${app.isEnabled ? 'bg-terminal-accent/10 text-terminal-accent' : 'bg-red-600/10 text-red-600'}`}>
                                                <IconComponent size={32} />
                                            </div>
                                            <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${app.isEnabled ? 'bg-green-500 text-black' : 'bg-red-600 text-white'}`}>
                                                {app.isEnabled ? 'ACTIVE MODULE' : 'MODULE HIDDEN'}
                                            </div>
                                        </div>
                                        <h4 className="font-black text-2xl text-white mb-2 uppercase tracking-tighter italic">{app.label}</h4>
                                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-10">{app.category} Layer</p>
                                        
                                        <div className="space-y-4 mb-10">
                                            <div className="text-[10px] font-bold text-gray-600 uppercase flex justify-between">
                                                <span>API Node:</span>
                                                <span className="text-white font-mono truncate max-w-[150px]">{app.apiEndpoint}</span>
                                            </div>
                                            <div className="text-[10px] font-bold text-gray-600 uppercase flex justify-between">
                                                <span>Status:</span>
                                                <span className="text-green-500">{app.healthStatus?.toUpperCase()}</span>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <button 
                                                onClick={() => onToggleApp(app.id)}
                                                className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${app.isEnabled ? 'bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white' : 'bg-green-600 text-white hover:bg-white hover:text-black'}`}
                                            >
                                                {app.isEnabled ? 'Hide From Users' : 'Show To Users'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* --- TAB: SITE BROADCAST --- */}
                    {activeTab === 'broadcast' && (
                        <div className="max-w-3xl mx-auto animate-in fade-in">
                            <div className="bg-[#0f111a] border border-white/5 rounded-[3rem] p-12 shadow-2xl space-y-10">
                                <div>
                                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4 flex items-center gap-4">
                                        <Megaphone size={32} className="text-terminal-accent" /> Intelligence Broadcast
                                    </h3>
                                    <p className="text-sm text-gray-400 font-medium">Messages will be distributed via Email and In-App notification protocols.</p>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-3">Broadcast Target Node</label>
                                        <div className="flex bg-black p-1.5 rounded-2xl border border-white/5 gap-2">
                                            {['ALL', 'PAID', 'UNPAID'].map(t => (
                                                <button 
                                                    key={t}
                                                    onClick={() => setBroadcastTarget(t as any)}
                                                    className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all ${broadcastTarget === t ? 'bg-terminal-accent text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                                                >
                                                    {t} SUBSCRIBERS
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-3">Institutional Message</label>
                                        <textarea 
                                            value={broadcastMsg}
                                            onChange={(e) => setBroadcastMsg(e.target.value)}
                                            className="w-full bg-black border border-white/5 rounded-3xl p-6 text-sm text-white outline-none focus:border-terminal-accent transition-all h-40 resize-none font-medium" 
                                            placeholder="ATTENTION: SYSTEM-WIDE NOTIFICATION TEXT..."
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-center gap-5">
                                            <Mail size={24} className="text-blue-400" />
                                            <div>
                                                <div className="text-[10px] font-black text-white uppercase mb-1">Email Blast</div>
                                                <div className="text-[9px] text-gray-500 font-bold uppercase">Direct SMTP Delivery</div>
                                            </div>
                                            <input type="checkbox" defaultChecked className="ml-auto accent-terminal-accent w-5 h-5" />
                                        </div>
                                        <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-center gap-5">
                                            <Bell size={24} className="text-yellow-400" />
                                            <div>
                                                <div className="text-[10px] font-black text-white uppercase mb-1">Push Alert</div>
                                                <div className="text-[9px] text-gray-500 font-bold uppercase">Terminal Intercept</div>
                                            </div>
                                            <input type="checkbox" defaultChecked className="ml-auto accent-terminal-accent w-5 h-5" />
                                        </div>
                                    </div>

                                    <button 
                                        onClick={handleSendBroadcast}
                                        className="w-full py-6 bg-terminal-accent text-black font-black text-lg uppercase tracking-[0.3em] rounded-full hover:bg-white transition-all shadow-[0_20px_60px_rgba(14,165,233,0.3)] flex items-center justify-center gap-4 group"
                                    >
                                        <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> INITIATE BROADCAST
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Finance Placeholder */}
                    {activeTab === 'finance' && (
                        <div className="bg-[#0f111a] border border-white/5 rounded-[3rem] p-32 flex flex-col items-center justify-center text-center opacity-40 animate-in fade-in">
                            <CardIcon size={80} className="mb-6 text-gray-700 animate-pulse" />
                            <h2 className="text-3xl font-black uppercase tracking-[0.4em] text-white italic">Finance Node Calibrating...</h2>
                            <p className="text-sm font-bold text-gray-500 mt-4 uppercase tracking-[0.2em]">Monitoring Live Binance Pay / Stripe Webhooks</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

const SectionLabel = ({ label, mt = "mt-0" }: any) => (
    <div className={`px-5 py-3 text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] ${mt} opacity-60`}>{label}</div>
);

const NavBtn = ({ active, onClick, icon: Icon, label, badge }: any) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-4 px-5 py-4 text-xs font-black rounded-2xl transition-all uppercase tracking-widest group ${active ? 'bg-red-600 text-white shadow-xl shadow-red-900/20' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'}`}
    >
        <Icon size={20} />
        <span className="flex-1 text-left">{label}</span>
        {badge && <span className="text-[10px] bg-black/40 px-2 py-0.5 rounded-lg text-white font-mono">{badge}</span>}
        {active && <ArrowRight size={14} className="ml-auto animate-in slide-in-from-left-1" />}
    </button>
);

const AdminStatCard = ({ label, value, change, icon: Icon, color }: any) => (
    <div className="bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden group shadow-2xl transition-all hover:border-terminal-accent/20">
        <div className={`absolute -bottom-4 -right-4 opacity-5 ${color} transition-transform duration-700 group-hover:scale-125 group-hover:rotate-12`}><Icon size={120}/></div>
        <div className="flex justify-between items-start relative z-10">
            <div>
                <p className="text-[11px] font-black text-gray-500 uppercase tracking-widest">{label}</p>
                <h3 className="text-4xl font-black text-white mt-3 tracking-tighter">{value}</h3>
            </div>
            <div className={`p-4 rounded-2xl bg-[#1a1e2e] border border-white/5 ${color} shadow-lg`}>
                <Icon size={24} />
            </div>
        </div>
        <div className={`mt-6 text-[10px] font-black inline-flex px-3 py-1 rounded-lg shadow-xl uppercase tracking-widest ${change.includes('+') ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-400'}`}>
            {change}
        </div>
    </div>
);