import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SignalsPanel } from './components/SignalsPanel';
import { AiAnalyzerWidget } from './components/AiAnalyzerWidget';
import { SettingsPanel } from './components/SettingsPanel';
import { AppsIntegrationGrid } from './components/AppsIntegrationGrid';
import { Marketplace } from './components/Marketplace';
import { LiveStreamStudio } from './components/LiveStreamStudio';
import { EducationHub } from './components/EducationHub';
import { Competitions } from './components/Competitions';
import { PortfolioManager } from './components/PortfolioManager';
import { TradingChart } from './components/TradingChart';
import { MarketCenter } from './components/MarketCenter';
import { AdminPanel } from './components/AdminPanel';
import { AuthFlow } from './components/AuthFlow';
import { IntroAnimation } from './components/IntroAnimation';
import { HomeDashboard } from './components/HomeDashboard';
import { VirtualTradingPlatform } from './components/VirtualTradingPlatform';
import { NewsTerminal } from './components/NewsTerminal';
import { LandingPage } from './components/LandingPage';

import { LanguageCode, AiSignalResponse, MarketplaceItem, UserProfile, AiHistoryItem, AppNotification, SystemAppConfig } from './types';
import { generateRoutiexSignal } from './services/geminiService';
import { Shield, ShieldCheck } from 'lucide-react';

const INITIAL_MARKET_ITEMS: MarketplaceItem[] = [
    { id: '1', title: 'Sniper Entry Indicator v4', category: 'Indicator', price: 49.99, rating: 4.8, sales: 1250, author: 'ProCode Systems', status: 'APPROVED', description: 'High probability entry signals for scalping.' },
    { id: '2', title: 'Gold Scalper EA (Low DD)', category: 'Strategy', price: 199.00, rating: 4.5, sales: 430, author: 'AlgoKings', status: 'APPROVED' },
    { id: '3', title: 'Ultra-Low Latency VPS London', category: 'VPS', price: 25.00, rating: 4.9, sales: 3200, author: 'Bayanat Host', status: 'APPROVED' }
];

const INITIAL_USERS: UserProfile[] = [
    { id: '1', firstName: 'Ahmed', lastName: 'Al-Saud', name: 'Ahmed Al-Saud', email: 'ahmed@example.com', role: 'user', status: 'active', plan: 'Pro', isPaid: true, joinedDate: '2023-12-01', lastLogin: '2024-03-15', ip: '192.168.1.4', isSeller: true, balance: 1250, aiUsageToday: 0 },
    { id: '2', firstName: 'John', lastName: 'Doe', name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', plan: 'Free', isPaid: false, joinedDate: '2024-01-10', lastLogin: '2024-03-14', ip: '44.12.33.91', isSeller: false, balance: 0, aiUsageToday: 1 }
];

const INITIAL_APP_CONFIG: SystemAppConfig[] = [
    { id: 'home', label: 'Home Dashboard', icon: 'Home', isEnabled: true, category: 'intelligence', description: 'Main landing and global news feed.', apiEndpoint: 'https://api.routiex.com/v1/news', healthStatus: 'healthy' },
    { id: 'dashboard', label: 'Institutional Terminal', icon: 'BarChart2', isEnabled: true, category: 'trading', description: 'Deep market analysis and execution.', apiEndpoint: 'https://api.routiex.com/v1/terminal', healthStatus: 'healthy' },
    { id: 'news-terminal', label: 'News Intelligence', icon: 'Newspaper', isEnabled: true, category: 'intelligence', description: 'Real-time grounded news sentiment.', apiEndpoint: 'https://api.routiex.com/v1/news-intel', healthStatus: 'healthy' },
    { id: 'ai-analysis', label: 'AI Scanner', icon: 'Rabbit', isEnabled: true, category: 'intelligence', description: 'Multi-modal strategy synthesis.', apiEndpoint: 'https://api.routiex.com/v1/ai-scan', healthStatus: 'healthy' },
    { id: 'studio', label: 'Live Studio Pro', icon: 'Video', isEnabled: true, category: 'social', description: 'Broadcasting and guest management.', apiEndpoint: 'https://api.routiex.com/v1/live', healthStatus: 'healthy' },
    { id: 'signals', label: 'Signal Hub', icon: 'Radio', isEnabled: true, category: 'trading', description: 'Copy-trading and expert signals.', apiEndpoint: 'https://api.routiex.com/v1/signals', healthStatus: 'healthy' },
    { id: 'routiex-trading', label: 'Virtual Trading', icon: 'MonitorPlay', isEnabled: true, category: 'trading', description: 'High-speed cloud simulation.', apiEndpoint: 'https://api.routiex.com/v1/sim', healthStatus: 'healthy' },
    { id: 'portfolio', label: 'My Wallet', icon: 'Wallet', isEnabled: true, category: 'trading', description: 'Fund management and cards.', apiEndpoint: 'https://api.routiex.com/v1/wallet', healthStatus: 'healthy' },
    { id: 'competitions', label: 'Competitions', icon: 'Trophy', isEnabled: true, category: 'social', description: 'Global trading tournaments.', apiEndpoint: 'https://api.routiex.com/v1/comp', healthStatus: 'healthy' },
    { id: 'community', label: 'Routiex Social', icon: 'Users', isEnabled: true, category: 'social', description: 'Trader chat and collaboration.', apiEndpoint: 'https://api.routiex.com/v1/social', healthStatus: 'healthy' },
    { id: 'marketplace', label: 'Marketplace', icon: 'ShoppingBag', isEnabled: true, category: 'social', description: 'Indicators and tools market.', apiEndpoint: 'https://api.routiex.com/v1/market', healthStatus: 'healthy' },
    { id: 'academy', label: 'Academy & VR', icon: 'GraduationCap', isEnabled: true, category: 'education', description: 'Educational courses and VR floor.', apiEndpoint: 'https://api.routiex.com/v1/edu', healthStatus: 'healthy' },
    { id: 'apps', label: 'App Integrations', icon: 'Grid', isEnabled: true, category: 'intelligence', description: 'External software connections.', apiEndpoint: 'https://api.routiex.com/v1/integrations', healthStatus: 'healthy' }
];

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'login'|'register'>('login');
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false); 
  const [isAdminUser, setIsAdminUser] = useState(false); 
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setView] = useState('landing'); 
  
  const [lang, setLang] = useState<LanguageCode>('en');
  const [isDark, setIsDark] = useState(true);
  const [aiSignal, setAiSignal] = useState<AiSignalResponse | null>(null);
  const [isSignalLoading, setIsSignalLoading] = useState(false);
  const [aiHistory, setAiHistory] = useState<AiHistoryItem[]>([]);
  
  const [marketItems, setMarketItems] = useState<MarketplaceItem[]>(INITIAL_MARKET_ITEMS);
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [appConfigs, setAppConfigs] = useState<SystemAppConfig[]>(INITIAL_APP_CONFIG);

  const [notifications, setNotifications] = useState<AppNotification[]>([
      { id: '1', title: 'System Online', message: 'All modules active.', time: 'Now', type: 'success', read: false },
      { id: '2', title: 'Market Alert', message: 'High volatility expected in US Session.', time: '10m ago', type: 'warning', read: false }
  ]);
  const [isSystemCheckOpen, setIsSystemCheckOpen] = useState(false);
  const [checkProgress, setCheckProgress] = useState(0);

  useEffect(() => {
    if (isDark) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
    } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleLogin = (adminStatus: boolean, userDetails: any) => {
      // MASTER ADMIN GATEWAY: admin/admin
      const isMasterAdmin = userDetails.email === 'admin' && userDetails.password === 'admin';
      
      if (isMasterAdmin) {
          setIsAdminUser(true);
          setIsAdminMode(true);
          setIsAuthenticated(true);
          setShowAuthModal(false);
          setCurrentUser({ 
            id: 'admin', firstName: 'System', lastName: 'Admin', name: 'Administrator', email: 'admin@routiex.com', 
            role: 'admin', status: 'active', plan: 'Institutional', isPaid: true, joinedDate: '', lastLogin: '', ip: 'ROOT', 
            isSeller: true, balance: 999999, aiUsageToday: 0
          });
          setNotifications(prev => [{ id: Date.now().toString(), title: 'Root Access', message: 'C-Panel Admin Mode Active.', time: 'Now', type: 'success', read: false }, ...prev]);
          return;
      }

      setIsAdminUser(adminStatus);
      setIsAuthenticated(true);
      setShowAuthModal(false);
      
      if (adminStatus) {
          setIsAdminMode(true); 
          setCurrentUser({ 
            id: 'admin', firstName: 'Admin', lastName: 'User', name: 'Administrator', email: userDetails.email, 
            role: 'admin', status: 'active', plan: 'Institutional', isPaid: true, joinedDate: '', lastLogin: '', ip: '', 
            isSeller: true, balance: 999999, aiUsageToday: 0
          });
      } else {
          // Check if user is banned
          const existing = users.find(u => u.email === userDetails.email);
          if (existing && existing.status === 'banned') {
              alert("Your account has been disabled by administrator.");
              setIsAuthenticated(false);
              return;
          }

          setIsAdminMode(false);
          setView('home'); 
          setCurrentUser({ 
            id: existing?.id || 'new-user', firstName: userDetails.firstName, lastName: userDetails.lastName, name: `${userDetails.firstName} ${userDetails.lastName}`,
            email: userDetails.email, role: 'user', status: 'active', plan: existing?.plan || 'Free', isPaid: existing?.isPaid || false, joinedDate: existing?.joinedDate || new Date().toISOString(),
            lastLogin: new Date().toISOString(), ip: '127.0.0.1', isSeller: false, balance: 0, aiUsageToday: 0
          });
      }
      setNotifications(prev => [{ id: Date.now().toString(), title: 'Login Successful', message: `Welcome to Routiex Core`, time: 'Now', type: 'success', read: false }, ...prev]);
  };

  const requireAuth = (action: () => void) => {
      if (!isAuthenticated) {
          setAuthInitialMode('login');
          setShowAuthModal(true);
      } else {
          action();
      }
  };

  const handleLogout = () => {
      setIsAuthenticated(false);
      setIsAdminUser(false);
      setIsAdminMode(false);
      setCurrentUser(null);
      setView('landing'); 
  };

  const handleGenerateSignal = async (symbol: string, price: number, strategy: string = 'SMC', customScript?: string) => {
    requireAuth(async () => {
        if (currentUser) {
             setIsSignalLoading(true);
             const signal = await generateRoutiexSignal(symbol, price, '1H', strategy, customScript);
             setIsSignalLoading(false);
             if (signal) {
                 setAiSignal(signal);
                 setAiHistory(prev => [
                     { id: Date.now(), timestamp: new Date().toISOString(), symbol: signal.symbol, data: signal },
                     ...prev
                 ]);
                 setNotifications(prev => [{ id: Date.now().toString(), title: 'AI Analysis Complete', message: `Signal generated for ${symbol}`, time: 'Now', type: 'info', read: false }, ...prev]);
             }
        }
    });
  };

  const runSystemCheck = () => {
      setIsSystemCheckOpen(true);
      setCheckProgress(0);
      const interval = setInterval(() => {
          setCheckProgress(prev => {
              if (prev >= 100) {
                  clearInterval(interval);
                  return 100;
              }
              return prev + 2;
          });
      }, 50);
  };

  const handleToggleApp = (id: string) => {
      setAppConfigs(prev => prev.map(app => app.id === id ? { ...app, isEnabled: !app.isEnabled } : app));
  };

  const renderTerminalView = () => {
    // Blocking check
    if (currentUser?.status === 'banned') {
        return (
            <div className="flex items-center justify-center h-full bg-black text-white p-10">
                <div className="text-center">
                    <ShieldCheck size={80} className="mx-auto text-red-500 mb-6" />
                    <h1 className="text-4xl font-black uppercase">Account Disabled</h1>
                    <p className="text-gray-500 mt-4">This account has been flagged for violation of system protocols.</p>
                </div>
            </div>
        );
    }

    switch (currentView) {
        case 'landing': return (
            <div className="animate-in fade-in duration-1000 slide-in-from-bottom-5 h-full perspective-2500">
                <LandingPage 
                    onLogin={() => { setAuthInitialMode('login'); setShowAuthModal(true); }} 
                    onRegister={() => { setAuthInitialMode('register'); setShowAuthModal(true); }}
                    onEnterTerminal={() => setView('home')}
                    isAuthenticated={isAuthenticated}
                />
            </div>
        );
        case 'home': return <HomeDashboard onShowSignal={(s) => setAiSignal(s)} />;
        case 'routiex-trading': return <VirtualTradingPlatform />;
        case 'news-terminal': return <NewsTerminal />;
        case 'dashboard': return <MarketCenter lang={lang} onAiRequest={(s) => handleGenerateSignal(s, 0, 'SMC')} />;
        case 'ai-analysis': 
            return (
                <div className="h-full w-full flex flex-col lg:flex-row gap-6 animate-fade-in-up p-4">
                    <div className="flex-1 bg-terminal-panel border border-terminal-border rounded-[2.5rem] flex flex-col relative overflow-hidden shadow-2xl glass-card">
                        <div className="flex-1 relative"><TradingChart isDark={isDark} onScan={(s, p) => handleGenerateSignal(s, p, 'SMC')} /></div>
                    </div>
                    <div className="w-full lg:w-96 h-full">
                         <AiAnalyzerWidget 
                            lang={lang} 
                            setView={setView} 
                            onGenerateSignal={handleGenerateSignal} 
                            isGenerating={isSignalLoading} 
                            usageCount={currentUser?.aiUsageToday || 0} 
                            hasPlan={currentUser?.plan !== 'Free'} 
                            onUpgrade={() => requireAuth(() => setView('settings'))}
                            aiSignal={aiSignal}
                            onCloseSignal={() => setAiSignal(null)}
                            history={aiHistory}
                            onSelectHistory={(signal) => setAiSignal(signal)}
                         />
                    </div>
                </div>
            );
        case 'community': return <div className="h-full p-4"><SignalsPanel /></div>; 
        case 'settings': return <div className="h-full p-4"><SettingsPanel lang={lang} /></div>;
        case 'apps': return <div className="h-full p-4"><AppsIntegrationGrid lang={lang} /></div>;
        case 'marketplace': return <div className="h-full p-4"><Marketplace lang={lang} items={marketItems} user={currentUser} onUpload={(item) => setMarketItems([...marketItems, {...item, id: Date.now().toString(), sales: 0, rating: 0, status: 'PENDING'} as MarketplaceItem])} onPurchase={() => {}} /></div>;
        case 'studio': return <div className="h-full"><LiveStreamStudio lang={lang} /></div>;
        case 'academy': return <div className="h-full p-4"><EducationHub lang={lang} /></div>;
        case 'competitions': return <div className="h-full p-4"><Competitions lang={lang} /></div>;
        case 'portfolio': return <div className="h-full p-4"><PortfolioManager lang={lang} /></div>;
        case 'signals': return <div className="h-full p-4"><SignalsPanel /></div>;
        default: return <HomeDashboard onShowSignal={(s) => setAiSignal(s)} />;
    }
  };

  if (showIntro) return <IntroAnimation onComplete={() => setShowIntro(false)} />;
  
  if (isAdminMode && isAuthenticated) {
    return (
        <div className="animate-in fade-in zoom-in-95 duration-700 h-screen perspective-2500">
            <AdminPanel 
                onLogout={handleLogout} 
                onEnterUserMode={() => { setIsAdminMode(false); setView('home'); }}
                users={users} setUsers={setUsers} 
                marketItems={marketItems} setMarketItems={setMarketItems}
                appConfigs={appConfigs}
                onToggleApp={handleToggleApp}
                notifications={notifications}
                setNotifications={setNotifications}
            />
        </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-terminal-bg text-terminal-text overflow-hidden transition-colors duration-500 font-sans relative">
      {showAuthModal && <AuthFlow onLogin={handleLogin} onClose={() => setShowAuthModal(false)} initialMode={authInitialMode} />}
      
      {currentView !== 'landing' && currentView !== 'routiex-trading' && (
          <Header 
            toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
            lang={lang} 
            setLang={setLang} 
            isDark={isDark} 
            toggleTheme={() => setIsDark(!isDark)} 
            notifications={notifications}
            onSystemCheck={runSystemCheck}
            onNavigate={(view) => setView(view)}
          />
      )}

      {isAdminUser && currentView !== 'landing' && (
          <button 
            onClick={() => setIsAdminMode(true)}
            className="fixed bottom-12 right-12 z-[100] bg-red-600 text-white px-10 py-5 rounded-[2rem] font-black text-xs shadow-[0_20px_50px_rgba(220,38,38,0.5)] hover:bg-red-500 transition-all border-2 border-red-400/50 flex items-center gap-4 uppercase tracking-[0.3em] animate-beacon-fast active:scale-95"
          >
              <Shield size={22} /> C-PANEL ADMIN
          </button>
      )}
      
      <div className="flex flex-1 overflow-hidden">
        {currentView !== 'landing' && (
            <Sidebar 
                isOpen={sidebarOpen} 
                currentView={currentView} 
                setView={setView} 
                lang={lang} 
                appConfigs={appConfigs}
            />
        )}
        <main className={`flex-1 overflow-y-auto custom-scrollbar relative bg-[#020617] ${currentView === 'routiex-trading' || currentView === 'home' || currentView === 'studio' || currentView === 'news-terminal' || currentView === 'landing' ? 'p-0' : 'p-2 md:p-3 lg:p-4'} perspective-2500`}>
            {renderTerminalView()}
        </main>
      </div>
      
      {aiSignal && currentView !== 'ai-analysis' && (
          <div className="fixed inset-0 z-[9999] pointer-events-auto">
              <AiAnalyzerWidget 
                lang={lang} 
                onGenerateSignal={handleGenerateSignal} 
                isGenerating={false} 
                usageCount={0} 
                hasPlan={true} 
                onUpgrade={() => {}}
                aiSignal={aiSignal}
                onCloseSignal={() => setAiSignal(null)}
                isModal={true}
                history={aiHistory}
                onSelectHistory={(signal) => setAiSignal(signal)}
              />
          </div>
      )}

      {isSystemCheckOpen && (
          <div className="fixed inset-0 z-[10000] bg-black/95 flex items-center justify-center p-4 backdrop-blur-3xl">
              <div className="w-full max-w-3xl bg-[#0f111a] border border-white/10 rounded-[4rem] shadow-[0_0_200px_rgba(0,0,0,0.9)] p-16 relative overflow-hidden glass-card">
                  <div className="text-center mb-16">
                      <div className="inline-flex items-center justify-center w-28 h-28 bg-terminal-accent/10 rounded-[2.5rem] mb-10 border border-terminal-accent/20">
                          <ShieldCheck size={64} className="text-terminal-accent animate-pulse" />
                      </div>
                      <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic">SPATIAL SCAN ACTIVE</h2>
                      <p className="text-gray-500 text-[12px] uppercase tracking-[0.6em] mt-6">Routiex Core v4.5 Integrity Protocol</p>
                  </div>

                  <div className="space-y-10 mb-16">
                      {[
                          { label: 'Neural Link Hub', status: checkProgress > 20 ? 'Optimal (12ms)' : 'CALIBRATING...' },
                          { label: 'Spatial Vector Bus', status: checkProgress > 40 ? 'Synchronized' : 'BOOTING...' },
                          { label: 'Multi-Modal Inference', status: checkProgress > 60 ? 'Active (Gemini 3)' : 'LOADING...' },
                          { label: 'Quantum Hash Matrix', status: checkProgress > 80 ? 'Validated' : 'HASHING...' },
                          { label: 'Workspace Persistence', status: checkProgress > 95 ? 'Ready' : 'MOUNTING...' }
                      ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-sm border-b border-white/5 pb-5">
                              <span className="text-gray-500 font-black uppercase tracking-[0.4em]">{item.label}</span>
                              <span className={`${item.status.includes('...') || item.status.includes('ING') ? 'text-yellow-500' : 'text-green-500'} font-mono font-bold uppercase tracking-widest`}>{item.status}</span>
                          </div>
                      ))}
                  </div>

                  <div className="w-full bg-[#1e2235] h-2.5 rounded-full overflow-hidden mb-12 shadow-inner">
                      <div className="h-full bg-gradient-to-r from-terminal-accent to-purple-600 transition-all duration-1000 ease-out shadow-[0_0_30px_#0ea5e9]" style={{ width: `${checkProgress}%` }}></div>
                  </div>

                  {checkProgress >= 100 && (
                      <div className="animate-in fade-in slide-in-from-bottom-4">
                          <button onClick={() => setIsSystemCheckOpen(false)} className="w-full bg-white text-black py-8 rounded-[3rem] font-black uppercase tracking-[0.5em] hover:bg-terminal-accent transition-all shadow-[0_30px_80px_rgba(255,255,255,0.1)] active:scale-95 text-lg">
                              ENTER THE FUTURE
                          </button>
                      </div>
                  )}
              </div>
          </div>
      )}
    </div>
  );
};

export default App;