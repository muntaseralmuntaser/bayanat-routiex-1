import React, { useEffect, useRef } from 'react';
import { LanguageCode } from '../types';
import { getTranslation } from '../utils/translations';
import { Search, Filter, Plus } from 'lucide-react';

interface Props {
    lang: LanguageCode;
}

export const WatchlistPanel: React.FC<Props> = ({ lang }) => {
    const t = (key: string) => getTranslation(lang, key);
    const widgetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (widgetRef.current) {
            widgetRef.current.innerHTML = '';
            const script = document.createElement('script');
            script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js';
            script.async = true;
            script.type = 'text/javascript';
            script.innerHTML = JSON.stringify({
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
                "plotLineColorGrowing": "rgba(41, 98, 255, 1)",
                "plotLineColorFalling": "rgba(255, 0, 0, 1)",
                "gridLineColor": "rgba(42, 46, 57, 0)",
                "scaleFontColor": "rgba(209, 213, 219, 1)",
                "belowLineFillColorGrowing": "rgba(41, 98, 255, 0.12)",
                "belowLineFillColorFalling": "rgba(255, 0, 0, 0.12)",
                "belowLineFillColorGrowingBottom": "rgba(41, 98, 255, 0)",
                "belowLineFillColorFallingBottom": "rgba(255, 0, 0, 0)",
                "symbolActiveColor": "rgba(41, 98, 255, 0.12)",
                "tabs": [
                    {
                        "title": "Global Indices",
                        "symbols": [
                            { "s": "FOREXCOM:SPXUSD", "d": "S&P 500" },
                            { "s": "FOREXCOM:NSXUSD", "d": "NASDAQ 100" },
                            { "s": "FOREXCOM:DJI", "d": "Dow Jones 30" },
                            { "s": "INDEX:NKY", "d": "Nikkei 225" },
                            { "s": "INDEX:DAX", "d": "DAX 40" },
                            { "s": "INDEX:HSI", "d": "Hang Seng" }
                        ],
                        "originalTitle": "Indices"
                    },
                    {
                        "title": "Equities",
                        "symbols": [
                            { "s": "NASDAQ:NVDA", "d": "NVIDIA" },
                            { "s": "NASDAQ:TSLA", "d": "Tesla" },
                            { "s": "NASDAQ:AAPL", "d": "Apple" },
                            { "s": "NASDAQ:AMZN", "d": "Amazon" },
                            { "s": "NASDAQ:MSFT", "d": "Microsoft" },
                            { "s": "NYSE:BABA", "d": "Alibaba" }
                        ],
                        "originalTitle": "Stocks"
                    },
                    {
                        "title": "Commodities",
                        "symbols": [
                            { "s": "COMEX:GC1!", "d": "Gold" },
                            { "s": "NYMEX:CL1!", "d": "Crude Oil" },
                            { "s": "COMEX:SI1!", "d": "Silver" },
                            { "s": "CBOT:ZC1!", "d": "Corn" }
                        ],
                        "originalTitle": "Futures"
                    },
                    {
                        "title": "FX Pairs",
                        "symbols": [
                            { "s": "FX:EURUSD" },
                            { "s": "FX:GBPUSD" },
                            { "s": "FX:USDJPY" },
                            { "s": "FX:AUDUSD" },
                            { "s": "FX:USDCHF" }
                        ],
                        "originalTitle": "Forex"
                    },
                    {
                        "title": "Crypto Hub",
                        "symbols": [
                            { "s": "BINANCE:BTCUSDT" },
                            { "s": "BINANCE:ETHUSDT" },
                            { "s": "BINANCE:SOLUSDT" },
                            { "s": "BINANCE:XRPUSDT" },
                            { "s": "BINANCE:BNBUSDT" }
                        ],
                        "originalTitle": "Crypto"
                    }
                ]
            });
            widgetRef.current.appendChild(script);
        }
    }, []);

    return (
        <div className="bg-terminal-panel border border-terminal-border rounded-lg h-full flex flex-col shadow-sm overflow-hidden">
            <div className="p-3 border-b border-terminal-border flex justify-between items-center bg-terminal-bg">
                <h3 className="text-xs font-bold text-terminal-text flex items-center gap-2 uppercase tracking-wider">
                    {t('watchlist')}
                </h3>
                <div className="flex items-center gap-2">
                     <button className="text-terminal-muted hover:text-terminal-text transition-colors">
                        <Search size={14} />
                    </button>
                    <button className="text-terminal-accent hover:bg-terminal-accent/10 p-1 rounded transition-colors">
                        <Plus size={14} />
                    </button>
                </div>
            </div>
            
            <div className="flex-1 overflow-hidden bg-terminal-bg/20 relative">
                 <div className="tradingview-widget-container h-full w-full" ref={widgetRef}>
                     <div className="tradingview-widget-container__widget"></div>
                 </div>
            </div>
        </div>
    );
};