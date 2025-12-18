import React, { useEffect, useState } from 'react';
import { Rabbit } from 'lucide-react';

export const Logo: React.FC<{ size?: 'sm' | 'md' | 'lg' | 'xl', animated?: boolean }> = ({ size = 'md', animated = true }) => {
    const dim = size === 'sm' ? 40 : size === 'md' ? 52 : size === 'lg' ? 80 : 100;
    const iconSize = size === 'sm' ? 22 : size === 'md' ? 30 : size === 'lg' ? 46 : 60;
    
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!animated) return;
        
        const triggerRun = () => {
            setIsRunning(true);
            setTimeout(() => setIsRunning(false), 2000);
        };

        const interval = setInterval(triggerRun, 25000); 
        return () => clearInterval(interval);
    }, [animated]);

    return (
        <div className="relative group cursor-pointer select-none shrink-0">
            {animated && (
                <div className="absolute inset-0 bg-terminal-accent/40 blur-3xl rounded-full animate-pulse group-hover:bg-terminal-accent/60 transition-all duration-700"></div>
            )}
            <div 
                className={`relative flex items-center justify-center bg-gradient-to-br from-terminal-accent via-blue-600 to-blue-900 rounded-3xl text-white shadow-[0_20px_50px_rgba(14,165,233,0.4)] border border-white/20 z-10 overflow-hidden transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`} 
                style={{ width: dim, height: dim }}
            >
                 <div className={`transition-all duration-1000 ${isRunning ? 'animate-rabbit-run' : ''}`}>
                    <Rabbit size={iconSize} strokeWidth={2.5} />
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer pointer-events-none"></div>
            </div>
            
            <style>{`
                @keyframes rabbit-run {
                    0% { transform: translateX(0) skewX(0deg); }
                    20% { transform: translateX(6px) skewX(-15deg) translateY(-3px); }
                    40% { transform: translateX(-3px) skewX(15deg) translateY(0); }
                    60% { transform: translateX(6px) skewX(-15deg) translateY(-3px); }
                    80% { transform: translateX(-3px) skewX(15deg) translateY(0); }
                    100% { transform: translateX(0) skewX(0deg); }
                }
                .animate-rabbit-run {
                    animation: rabbit-run 0.4s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};