import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Sidebar } from './components/Sidebar.tsx';
import { SignalsPanel } from './components/SignalsPanel.tsx';
import { AiAnalyzerWidget } from './components/AiAnalyzerWidget.tsx';
import { SettingsPanel } from './components/SettingsPanel.tsx';
import { AppsIntegrationGrid } from './components/AppsIntegrationGrid.tsx';
import { Marketplace } from './components/Marketplace.tsx';
import { LiveStreamStudio } from './components/LiveStreamStudio.tsx';
import { EducationHub } from './components/EducationHub.tsx';
import { Competitions } from './components/Competitions.tsx';
import { PortfolioManager } from './components/PortfolioManager.tsx';
import { TradingChart } from './components/TradingChart.tsx';
import { MarketCenter } from './components/MarketCenter.tsx';
import { AdminPanel } from './components/AdminPanel.tsx';
import { AuthFlow } from './components/AuthFlow.tsx';
import { IntroAnimation } from './components/IntroAnimation.tsx';
import { HomeDashboard } from './components/HomeDashboard.tsx';
import { VirtualTradingPlatform } from './components/VirtualTradingPlatform.tsx';
import { NewsTerminal } from './components/NewsTerminal.tsx';

import { LanguageCode, AiSignalResponse, MarketplaceItem, UserProfile, AiHistoryItem, AppNotification, SystemAppConfig } from './types.ts';
import { generateRoutiexSignal } from './services/geminiService.ts';

const INITIAL_MARKET_ITEMS: MarketplaceItem[] = [
    { id: '1', title: 'Sniper Entry Indicator v4', category: 'Indicator', price: 49.99, rating: 4.8, sales: 1250, author: 'ProCode Systems', status: 'APPROVED' },
    { id: '2', title: 'Gold Scalper EA', category: 'Strategy', price: 199.00, rating: 4.5, sales: 430, author: 'AlgoKings', status: 'APPROVED' }
];

const INITIAL_USERS: UserProfile[] = [
    { id: '1', firstName: 'Ahmed', lastName: 'Al-Saud', name: 'Ahmed Al-Saud', email: 'ahmed@example.com', role: 'user', status: 'active', plan: 'Pro', isPaid: true, joinedDate: '2023-12-01', lastLogin: '2024-03-15', ip: '192.168.1.4', isSeller: true, balance: 1250, aiUsageToday: 0 }
];

const INITIAL_APP_CONFIG: SystemAppConfig[] = [
    { id: 'home', label: 'Home Dashboard', icon: 'Home', isEnabled: true, category: 'intelligence' },
    { id: 'dashboard', label: 'Institutional Terminal', icon: 'BarChart2', isEnabled: true, category: 'trading' },
    { id: 'news-terminal', label: 'News Intelligence', icon: 'Newspaper', isEnabled: true, category: 'intelligence' },
    { id: 'ai-analysis', label: 'AI Scanner', icon: 'Rabbit', isEnabled: true, category: 'intelligence' },
    { id: 'studio', label: 'Live Studio Pro', icon: 'Video', isEnabled: true, category: 'social' },
    { id: 'signals', label: 'Signal Hub', icon: 'Radio', isEnabled: true, category: 'trading' },
    { id: 'routiex-trading', label: 'Virtual Trading', icon: 'MonitorPlay', isEnabled: true, category: 'trading' },
    { id: 'portfolio', label: 'My Wallet', icon: 'Wallet', isEnabled: true, category: 'trading' },
    { id: 'marketplace', label: 'Marketplace', icon: 'ShoppingBag', isEnabled: true, category: 'social' },
    { id: 'academy', label: 'Academy & VR', icon: 'GraduationCap', isEnabled: true, category: 'education' },
    { id: 'apps', label: 'App Integrations', icon: 'Grid', isEnabled: true, category: 'intelligence' }
];

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false); 
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setView] = useState('home'); 
  const [lang, setLang] = useState<LanguageCode>('en');
  const [isDark, setIsDark] = useState(true);
  const [aiSignal, setAiSignal] = useState<AiSignalResponse | null>(null);
  const [isSignalLoading, setIsSignalLoading] = useState(false);
  const [aiHistory, setAiHistory] = useState<AiHistoryItem[]>([]);
  const [marketItems, setMarketItems] = useState<MarketplaceItem[]>(INITIAL_MARKET_ITEMS);
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [appConfigs, setAppConfigs] = useState<SystemAppConfig[]>(INITIAL_APP_CONFIG);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const handleLogin = (adminStatus: boolean, userDetails: any) => {
      setIsAuthenticated(true);
      setShowAuthModal(false);
      if (adminStatus) setIsAdminMode(true);
      setCurrentUser({ 
        ...INITIAL_USERS[0], 
        name: userDetails.firstName + " " + userDetails.lastName, 
        email: userDetails.email,
        role: adminStatus ? 'admin' : 'user'
      });
      setView('home');
  };

  const handleLogout = () => {
      setIsAuthenticated(false);
      setIsAdminMode(false);
      setCurrentUser(null);
      setView('home');
  };

  const handleGenerateSignal = async (symbol: string, price: number, strategy: string = 'SMC', customScript?: string) => {
      if (!isAuthenticated) {
          setShowAuthModal(true);
          return;
      }
      setIsSignalLoading(true);
      const signal = await generateRoutiexSignal(symbol, price, '1H', strategy, customScript);
      setIsSignalLoading(false);
      if (signal) {
          setAiSignal(signal);
          setAiHistory(prev => [{ id: Date.now(), timestamp: new Date().toISOString(), symbol: signal.symbol, data: signal }, ...prev]);
      }
  };

  const renderTerminalView = () => {
    switch (currentView) {
        case 'home': return <HomeDashboard onShowSignal={(s) => setAiSignal(s)} />;
        case 'routiex-trading': return <VirtualTradingPlatform />;
        case 'news-terminal': return <NewsTerminal />;
        case 'dashboard': return <MarketCenter lang={lang} onAiRequest={(s) => handleGenerateSignal(s, 0, 'SMC')} />;
        case 'ai-analysis': return (
            <div className="h-full w-full flex flex-col lg:flex-row gap-6 p-4">
                <div className="flex-1 bg-terminal-panel border border-terminal-border rounded-[2.5rem] relative overflow-hidden shadow-2xl glass-card">
                    <TradingChart isDark={isDark} onScan={(s, p) => handleGenerateSignal(s, p, 'SMC')} />
                </div>
                <div className="w-full lg:w-96">
                     <AiAnalyzerWidget 
                        lang={lang} 
                        onGenerateSignal={handleGenerateSignal} 
                        isGenerating={isSignalLoading} 
                        usageCount={0} 
                        hasPlan={true} 
                        onUpgrade={() => setShowAuthModal(true)}
                        aiSignal={aiSignal}
                        onCloseSignal={() => setAiSignal(null)}
                        history={aiHistory}
                        onSelectHistory={(signal) => setAiSignal(signal)}
                     />
                </div>
            </div>
        );
        case 'marketplace': return <div className="h-full p-4"><Marketplace lang={lang} items={marketItems} user={currentUser} onUpload={() => {}} onPurchase={() => {}} /></div>;
        case 'studio': return <div className="h-full"><LiveStreamStudio lang={lang} /></div>;
        case 'academy': return <div className="h-full p-4"><EducationHub lang={lang} /></div>;
        case 'portfolio': return <div className="h-full p-4"><PortfolioManager lang={lang} /></div>;
        case 'settings': return <div className="h-full p-4"><SettingsPanel lang={lang} /></div>;
        case 'apps': return <div className="h-full p-4"><AppsIntegrationGrid lang={lang} /></div>;
        default: return <HomeDashboard onShowSignal={(s) => setAiSignal(s)} />;
    }
  };

  if (showIntro) return <IntroAnimation onComplete={() => setShowIntro(false)} />;
  
  if (isAdminMode && isAuthenticated) {
    return <AdminPanel onLogout={handleLogout} onEnterUserMode={() => setIsAdminMode(false)} users={users} setUsers={setUsers} marketItems={marketItems} setMarketItems={setMarketItems} appConfigs={appConfigs} onToggleApp={() => {}} notifications={notifications} setNotifications={setNotifications} />;
  }

  return (
    <div className="flex flex-col h-screen bg-terminal-bg text-terminal-text overflow-hidden font-sans relative">
      {showAuthModal && <AuthFlow onLogin={handleLogin} onClose={() => setShowAuthModal(false)} />}
      
      <Header 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
        lang={lang} setLang={setLang} 
        isDark={isDark} toggleTheme={() => setIsDark(!isDark)} 
        notifications={notifications}
        onSystemCheck={() => {}}
        onNavigate={(v) => setView(v)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={sidebarOpen} currentView={currentView} setView={setView} lang={lang} appConfigs={appConfigs} />
        <main className="flex-1 overflow-y-auto custom-scrollbar relative">
            {renderTerminalView()}
        </main>
      </div>
    </div>
  );
};

export default App;