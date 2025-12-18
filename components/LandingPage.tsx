import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { 
    ArrowRight, PlayCircle, Shield, Globe, Zap, Target, 
    Radio, Lock, Settings, Users, Radar, 
    TrendingUp, TrendingDown, Activity, CheckCircle2, ChevronDown, 
    Database, Smartphone, Cpu, Layers, BarChart2,
    ShieldCheck, Scan, ExternalLink, Sparkles, Server,
    MousePointer2, BarChart3, LineChart, Code2, BrainCircuit,
    Maximize, Terminal, Activity as ActivityIcon, BarChart4,
    Fingerprint, ListTree, AreaChart, Network, Cloud, HardDrive, 
    Workflow, Binary, Box
} from 'lucide-react';
import { TopAnalysts3D } from './TopAnalysts3D';

interface Props {
    onLogin: () => void;
    onRegister: () => void;
    onEnterTerminal: () => void;
    isAuthenticated: boolean;
}

const NavLink: React.FC<{ label: string; href: string }> = ({ label, href }) => (
    <a href={href} className="hover:text-terminal-accent transition-all duration-300 cursor-pointer relative group block py-2">
        {label}
        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-terminal-accent transition-all duration-300 group-hover:w-full"></span>
    </a>
);

export const LandingPage: React.FC<Props> = ({ onLogin, onRegister, onEnterTerminal, isAuthenticated }) => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen bg-[#020617] text-white font-sans overflow-x-hidden relative scroll-smooth selection:bg-terminal-accent selection:text-black">
            {/* SPATIAL AMBIENCE SYSTEM */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 future-grid opacity-30 transform transition-transform duration-[3s] ease-out" 
                     style={{ transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px) scale(1.1)` }}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020617]/80 to-[#020617]"></div>
                
                {/* Institutional Glow Nodes */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-blue-600/5 blur-[180px] rounded-full"></div>
            </div>

            {/* NAV: CRYSTAL PORTER */}
            <nav className="fixed top-0 left-0 right-0 z-[100] h-20 flex items-center justify-between px-10 md:px-20 transition-all duration-700 bg-black/10 backdrop-blur-3xl border-b border-white/5">
                <div className="flex items-center gap-6 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                    <div className="transform group-hover:scale-110 transition-transform duration-700">
                        <Logo size="md" />
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="text-2xl font-black tracking-tighter leading-none block uppercase">ROUTIEX</span>
                        <span className="text-[10px] text-terminal-accent font-black uppercase tracking-[0.4em] mt-1.5 opacity-80 animate-pulse">SYSTEM CORE V4.5</span>
                    </div>
                </div>
                
                <div className="hidden xl:flex items-center gap-14 text-[11px] font-black uppercase tracking-[0.6em] text-gray-500">
                    <NavLink label="PORTAL" href="#showcase" />
                    <NavLink label="NEURAL" href="#neural" />
                    <NavLink label="SERVICES" href="#ecosystem" />
                    <NavLink label="INFRA" href="#infrastructure" />
                    <NavLink label="ALPHA" href="#analysts" />
                </div>

                <div className="flex items-center gap-10">
                    {isAuthenticated ? (
                        <button 
                            onClick={onEnterTerminal}
                            className="relative px-10 py-3 bg-terminal-accent text-black font-black text-[11px] uppercase tracking-[0.3em] rounded-full hover:bg-white transition-all shadow-[0_15px_40px_rgba(14,165,233,0.3)] flex items-center gap-3 group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/30 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12"></div>
                            LAUNCH TERMINAL <ArrowRight size={16} strokeWidth={3} />
                        </button>
                    ) : (
                        <>
                            <button onClick={onLogin} className="text-[11px] font-black uppercase tracking-[0.5em] text-gray-400 hover:text-white transition-colors">LOGIN</button>
                            <button onClick={onRegister} className="px-10 py-2.5 bg-white text-black rounded-full font-black text-[11px] uppercase tracking-[0.3em] hover:bg-terminal-accent transition-all shadow-2xl">INITIALIZE</button>
                        </>
                    )}
                </div>
            </nav>

            {/* HERO SECTION */}
            <section className="relative pt-44 pb-32 px-10 flex flex-col items-center text-center max-w-7xl mx-auto z-10">
                <div className="inline-flex items-center gap-5 px-8 py-2.5 rounded-full glass-card text-terminal-accent text-[11px] font-black uppercase tracking-[0.6em] mb-12 shadow-2xl border border-terminal-accent/20 animate-fade-in-up">
                    <Radar size={14} className="animate-pulse" />
                    <span>AUTHENTICATING INSTITUTIONAL DATA LAYER</span>
                </div>

                {/* THE PROFESSIONAL TERMINAL SHOWCASE */}
                <div id="showcase" className="relative mb-24 w-full max-w-6xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="bg-[#0b0f1a] border border-white/10 rounded-[3rem] shadow-[0_100px_200px_-50px_rgba(0,0,0,1)] overflow-hidden relative group">
                        
                        <div className="h-14 bg-black/40 border-b border-white/10 flex items-center px-8 gap-10 backdrop-blur-xl shrink-0">
                            <div className="flex gap-2.5">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                            </div>
                            <div className="flex-1 max-w-xl h-8 bg-white/5 rounded-xl border border-white/5 flex items-center px-4 gap-4">
                                <Lock size={12} className="text-gray-600" />
                                <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase truncate">core.orbital.terminal/v4.5/secure_node</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-[9px] font-black text-green-500 tracking-widest uppercase">Live Node</span>
                            </div>
                        </div>

                        <div className="relative p-8 md:p-12 flex flex-col lg:flex-row gap-8 bg-gradient-to-br from-[#0b0f1a] to-[#020617] min-h-[600px]">
                            
                            <div className="lg:w-1/2 flex flex-col justify-between text-left">
                                <div>
                                    <div className="relative mb-6 overflow-hidden">
                                        <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-none uppercase italic text-white drop-shadow-[0_0_80px_rgba(255,255,255,0.1)] animate-text-reveal relative z-10">WEB</h1>
                                        <div className="absolute -bottom-4 left-0 w-full h-[60px] bg-gradient-to-r from-[#1279b5] to-blue-900 rounded-full blur-[40px] opacity-40 animate-pulse"></div>
                                    </div>
                                    
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-terminal-accent/10 border border-terminal-accent/20 rounded-2xl flex items-center justify-center text-terminal-accent shadow-inner"><Cpu size={24} /></div>
                                            <div>
                                                <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">Neural Matrix</div>
                                                <div className="text-sm font-bold text-white">Gemini 3 Pro Multimodal Interface</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-terminal-accent/10 border border-terminal-accent/20 rounded-2xl flex items-center justify-center text-terminal-accent shadow-inner"><Shield size={24} /></div>
                                            <div>
                                                <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">Security Layer</div>
                                                <div className="text-sm font-bold text-white">Quantum Hash Verified Handshake</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 p-6 bg-black/40 border border-white/5 rounded-3xl relative overflow-hidden group">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Intelligence Feed</span>
                                        <span className="text-[9px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded">SYNC OK</span>
                                    </div>
                                    <div className="space-y-2 font-mono text-[11px]">
                                        <div className="text-gray-300 flex items-center gap-2"><span className="text-terminal-accent">></span> Scanning XAU/USD liquidity sweeps...</div>
                                        <div className="text-gray-300 flex items-center gap-2"><span className="text-terminal-accent">></span> Institutional buy-side pressure at 2034.50</div>
                                        <div className="text-terminal-accent flex items-center gap-2 animate-pulse"><span className="text-terminal-accent">></span> Neural Bridge: Confidence Score 94.2%</div>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:w-1/2 flex flex-col gap-6">
                                <div className="flex-1 bg-black/40 border border-white/10 rounded-3xl p-6 relative overflow-hidden flex flex-col">
                                    <div className="flex justify-between items-center mb-6">
                                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                            <AreaChart size={14} className="text-terminal-accent" /> Institutional Volatility Map
                                        </h4>
                                        <button className="text-[10px] font-bold text-terminal-accent hover:underline">1H TF</button>
                                    </div>
                                    <div className="flex-1 flex items-end gap-1.5 px-2">
                                        {[40, 65, 30, 85, 45, 90, 60, 40, 75, 55, 30, 50, 80, 65].map((h, i) => (
                                            <div key={i} className="flex-1 bg-gradient-to-t from-terminal-accent/20 to-terminal-accent/60 rounded-t-sm hover:to-white transition-all duration-500" style={{ height: `${h}%` }}></div>
                                        ))}
                                    </div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-10"><ActivityIcon size={120} className="text-terminal-accent" /></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 h-48">
                                    <div className="bg-black/40 border border-white/10 rounded-3xl p-5 flex flex-col justify-between">
                                        <div>
                                            <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Global Node</div>
                                            <div className="text-lg font-black text-white">BTC / USDT</div>
                                        </div>
                                        <div className="flex items-end justify-between">
                                            <div className="text-xl font-mono font-bold text-green-500">69,420.00</div>
                                            <TrendingUp size={16} className="text-green-500 mb-1" />
                                        </div>
                                    </div>
                                    <div className="bg-[#1a1e2e]/40 border border-terminal-accent/20 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-terminal-accent/5 animate-pulse"></div>
                                        <div>
                                            <div className="text-[9px] font-black text-terminal-accent uppercase tracking-widest mb-1">Neural Engine</div>
                                            <div className="text-sm font-bold text-white">SIGNAL STATUS</div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-2xl bg-terminal-accent flex items-center justify-center text-black shadow-lg"><BrainCircuit size={20} /></div>
                                            <div className="text-xs font-black text-terminal-accent uppercase">92% Bias</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-[85%] h-20 bg-terminal-accent/10 blur-[100px] mx-auto -mt-10 rounded-full opacity-30"></div>
                </div>

                <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mb-24 font-light leading-relaxed tracking-tight animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    Routiex architectures the data layer of the <span className="text-white font-bold">next generation</span>. Experience deep institutional analytics in a professional, front-facing immersive workspace.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-12 mb-40 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                    <button onClick={isAuthenticated ? onEnterTerminal : onRegister} className="px-16 py-7 bg-[#1279b5] text-white font-black text-lg uppercase tracking-[0.4em] rounded-full hover:bg-white hover:text-black transition-all shadow-[0_30px_80px_rgba(18,121,181,0.5)] group scale-105 active:scale-95 flex items-center justify-center gap-5 border border-white/10">
                        {isAuthenticated ? 'GO TO TERMINAL' : 'INITIALIZE SYSTEM'} 
                        <ArrowRight size={26} strokeWidth={3} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                    <button className="px-14 py-7 bg-[#0b0f1a]/80 backdrop-blur-2xl text-white rounded-full font-black text-lg uppercase tracking-[0.4em] hover:bg-white/10 transition-all border border-white/10 flex items-center gap-5 group/tour shadow-2xl">
                        <PlayCircle size={26} className="text-terminal-accent group-hover/tour:scale-110 transition-transform" /> VIEW SPECS
                    </button>
                </div>
            </section>

            {/* SERVICES DEEP DIVE SECTION */}
            <section id="ecosystem" className="w-full bg-[#050508]/60 py-40 relative border-y border-white/5">
                <div className="max-w-7xl mx-auto px-10">
                    <div className="text-center mb-32">
                        <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic mb-6">WEB SERVICE <span className="text-terminal-accent">INTELLIGENCE</span></h2>
                        <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
                            A distributed suite of high-throughput trading services engineered for modern institutional execution.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <ServiceCard 
                            icon={BrainCircuit}
                            title="Neural Hub"
                            desc="Proprietary LLM-driven market analysis utilizing Gemini 3 Pro for deep multi-modal sentiment and alpha synthesis."
                            features={["250k Token Context", "Sentiment Correlation", "Alpha Score Engine"]}
                            color="terminal-accent"
                        />
                        <ServiceCard 
                            icon={Network}
                            title="API Bridge"
                            desc="Ultra-low latency SaaS connectivity layer for direct signal routing to MetaTrader 4/5, Binance, and FIX API."
                            features={["< 12ms Round-trip", "Native Sync Layer", "Direct-to-Broker"]}
                            color="blue-500"
                        />
                        <ServiceCard 
                            icon={Server}
                            title="Node Matrix"
                            desc="Globally distributed cloud infrastructure providing zero-downtime data persistence and edge-cached feeds."
                            features={["99.99% Uptime SLA", "AES-256 Hashing", "Global CDN Nodes"]}
                            color="purple-500"
                        />
                        <ServiceCard 
                            icon={Binary}
                            title="Algo Labs"
                            desc="Institutional-grade algorithmic tools including Dark Pool trackers and order flow volume profile analyzers."
                            features={["Liquidity Mapping", "SMC Automation", "Custom Pine Bridge"]}
                            color="yellow-500"
                        />
                    </div>
                </div>
            </section>

            {/* INFRASTRUCTURE SECTION */}
            <section id="infrastructure" className="py-40 bg-[#020617] relative">
                <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-terminal-accent/5 blur-[120px] rounded-full animate-pulse"></div>
                        <div className="bg-[#0b0f1a] border border-white/10 rounded-[4rem] p-12 shadow-2xl relative overflow-hidden">
                             <div className="flex justify-between items-center mb-12">
                                <div className="text-[11px] font-black text-gray-500 uppercase tracking-[0.5em]">Backbone Node Health</div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-[11px] font-black text-green-500 uppercase tracking-widest">Live Sync</span>
                                </div>
                             </div>
                             <div className="space-y-8">
                                 <SpecRow label="Global Sync Latency" val="12ms" />
                                 <SpecRow label="API Throughput" val="14.2k req/s" />
                                 <SpecRow label="Data Compression" val="X-Zstd v2.1" />
                                 <SpecRow label="Auth Protocal" val="OAuth2 + TLS 1.3" />
                                 <SpecRow label="Cluster Redundancy" val="3-Node Multi-AZ" />
                             </div>
                        </div>
                    </div>
                    <div className="text-left space-y-12">
                        <div className="inline-flex items-center gap-3 px-5 py-2 bg-terminal-accent/10 border border-terminal-accent/20 rounded-full text-terminal-accent text-[10px] font-black uppercase tracking-widest">
                            <Workflow size={14} /> Backend Infrastructure
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9]">THE BAYANAT<br/><span className="text-terminal-accent">BACKBONE</span></h2>
                        <p className="text-xl text-gray-500 font-light leading-relaxed">
                            Routiex Pro is built on a private optical fiber backbone. Our proprietary data compression ensures institutional feeds arrive at your terminal in near real-time.
                        </p>
                        <div className="grid grid-cols-2 gap-10">
                            <div>
                                <div className="text-4xl font-black text-white mb-2">99.98%</div>
                                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest tracking-[0.2em]">Reliability</div>
                            </div>
                            <div>
                                <div className="text-4xl font-black text-white mb-2">12ms</div>
                                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest tracking-[0.2em]">Average Ping</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ALPHA NETWORK */}
            <section id="analysts" className="w-full py-40 md:py-60 bg-[#010103] relative overflow-hidden border-t border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.1)_0%,transparent_80%)]"></div>
                <div className="max-w-7xl mx-auto px-10 relative z-10 text-left">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-20 mb-32">
                        <div className="flex items-center gap-16">
                            <div className="w-36 h-36 md:w-44 md:h-44 bg-[#1279b5] rounded-[4rem] flex items-center justify-center text-white shadow-2xl transform rotate-6 border border-white/10">
                                <Users size={72} strokeWidth={2} />
                            </div>
                            <div>
                                <h3 className="text-3xl md:text-4xl font-black text-terminal-accent uppercase tracking-[0.8em]">Alpha Network</h3>
                                <p className="text-8xl md:text-[11rem] font-black text-white mt-8 uppercase tracking-tighter leading-none italic">Elite Nodes</p>
                            </div>
                        </div>
                        <button className="px-20 md:px-28 py-10 md:py-14 glass-card rounded-[4rem] font-black text-xs md:text-sm uppercase tracking-[0.8em] hover:bg-terminal-accent hover:text-black transition-all shadow-2xl active:scale-95">JOIN GLOBAL HUB</button>
                    </div>
                    <TopAnalysts3D />
                </div>
            </section>

            {/* INSTITUTIONAL FOOTER */}
            <footer className="border-t border-white/5 bg-[#010103] pt-40 pb-20 px-10 relative z-50">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-40 text-left">
                    <div className="flex flex-col max-w-4xl">
                        <div className="flex items-center gap-16 mb-16">
                             <div className="scale-[1.8] transform rotate-[-12deg] shadow-2xl"><Logo size="md" /></div>
                             <span className="text-8xl md:text-9xl font-black tracking-tighter italic ml-12 uppercase">Routiex</span>
                        </div>
                        <p className="text-gray-600 text-3xl md:text-4xl leading-relaxed mb-20 font-extralight tracking-tight italic">Redefining institutional dominance. Architected by Bayanat Tech Group.</p>
                        <div className="flex gap-10">
                            {[Globe, Smartphone, Layers, Radio, Shield, Database].map((I, i) => (
                                <button key={i} className="w-20 h-20 glass-card rounded-[2rem] hover:border-terminal-accent hover:text-white transition-all text-gray-600 flex items-center justify-center shadow-2xl group/icon hover:-translate-y-2">
                                    <I size={28} />
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-40 shrink-0">
                        <FooterCol title="Services" links={['Neural Link', 'SaaS Bridge', 'Node Matrix', 'Algo Labs']} />
                        <FooterCol title="Company" links={['About Hub', 'Legal Roots', 'Auth SEC', 'Node Map']} />
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-60 pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
                    <p className="text-[14px] text-gray-700 font-black uppercase tracking-[1em]">&copy; 2024 Bayanat Tech Group • V4.5</p>
                    <div className="flex gap-12 text-[11px] font-black uppercase text-gray-700 tracking-[0.5em]">
                        <a href="#" className="hover:text-white transition-colors">Privacy Node</a>
                        <a href="#" className="hover:text-white transition-colors">Term Roots</a>
                        <a href="#" className="hover:text-white transition-colors">SEC Auth</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const ServiceCard = ({ icon: Icon, title, desc, features, color }: any) => (
    <div className="bg-[#0f111a] border border-white/5 rounded-[2.5rem] p-10 hover:border-terminal-accent/30 transition-all group shadow-2xl flex flex-col">
        <div className={`w-16 h-16 bg-terminal-accent/10 border border-terminal-accent/20 rounded-2xl flex items-center justify-center text-terminal-accent mb-10 group-hover:scale-110 transition-transform`}>
            <Icon size={32} />
        </div>
        <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">{title}</h3>
        <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 flex-1">{desc}</p>
        <ul className="space-y-4 pt-6 border-t border-white/5">
            {features.map((f: string, i: number) => (
                <li key={i} className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <CheckCircle2 size={14} className="text-terminal-accent" /> {f}
                </li>
            ))}
        </ul>
    </div>
);

const SpecRow = ({ label, val }: { label: string, val: string }) => (
    <div className="flex justify-between items-center pb-4 border-b border-white/5">
        <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{label}</span>
        <span className="text-sm font-black text-white font-mono">{val}</span>
    </div>
);

const FooterCol = ({ title, links }: any) => (
    <div className="space-y-12">
        <h4 className="text-[16px] font-black text-white uppercase tracking-[1em] mb-12 relative">
            {title}
            <div className="absolute -bottom-6 left-0 w-20 h-[4px] bg-terminal-accent"></div>
        </h4>
        <ul className="space-y-8">
            {links.map((link: string) => (
                <li key={link}><a href="#" className="text-3xl font-bold text-gray-600 hover:text-terminal-accent transition-all block uppercase tracking-[0.1em] hover:translate-x-4">{link}</a></li>
            ))}
        </ul>
    </div>
);