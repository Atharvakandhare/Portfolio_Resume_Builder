import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { getThemeComponent } from '../../utils/themeConfig';
import PreviewFrame from '../ui/PreviewFrame';
import { Monitor, Tablet, Smartphone, Maximize2, RotateCcw, ExternalLink } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const LivePreviewPanel = () => {
    const { theme, customThemeConfig } = usePortfolio();
    const CurrentThemeComponent = getThemeComponent(theme);
    const [device, setDevice] = useState('desktop'); // desktop, tablet, mobile
    const [scale, setScale] = useState(1);

    const deviceConfig = {
        desktop: { width: '100%', height: '100%', icon: Monitor, label: 'Desktop' },
        tablet: { width: '768px', height: '100%', icon: Tablet, label: 'Tablet' },
        mobile: { width: '375px', height: '100%', icon: Smartphone, label: 'Mobile' },
    };

    return (
        <div className="flex flex-col h-full bg-slate-900 overflow-hidden relative">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-6 py-3 bg-black/40 backdrop-blur-md border-b border-white/10 z-20">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="ml-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-gray-400 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        localhost:3000
                    </div>
                </div>

                <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10">
                    {Object.entries(deviceConfig).map(([key, config]) => {
                        const Icon = config.icon;
                        return (
                            <button
                                key={key}
                                onClick={() => setDevice(key)}
                                className={clsx(
                                    "p-2 rounded-md transition-all duration-200",
                                    device === key
                                        ? "bg-white/10 text-white shadow-sm"
                                        : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                                )}
                                title={config.label}
                            >
                                <Icon size={16} />
                            </button>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-500 hover:text-white transition-colors" title="Reload Frame">
                        <RotateCcw size={16} />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-white transition-colors" title="Open in New Tab">
                        <ExternalLink size={16} />
                    </button>
                </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 overflow-hidden relative flex items-center justify-center p-8 bg-[radial-gradient(#2a2a2a_1px,transparent_1px)] [background-size:16px_16px]">
                <motion.div
                    layout
                    initial={false}
                    animate={{
                        width: deviceConfig[device].width,
                        height: device === 'mobile' || device === 'tablet' ? '90%' : '100%'
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 25 }}
                    className={clsx(
                        "relative bg-white shadow-2xl overflow-hidden transition-all duration-300",
                        device === 'mobile' || device === 'tablet' ? 'rounded-[2rem] border-8 border-gray-800' : 'rounded-b-lg rounded-t-none border-0'
                    )}
                >
                    {/* Device Notch/Camera for Mobile/Tablet */}
                    {(device === 'mobile' || device === 'tablet') && (
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-gray-800 rounded-b-xl z-20 flex justify-center items-center">
                            <div className="w-16 h-1 bg-[#1a1a1a] rounded-full" />
                        </div>
                    )}

                    <div className="w-full h-full bg-white text-black overflow-y-auto scrollbar-hide">
                        <PreviewFrame className="w-full h-full border-0 bg-white" config={customThemeConfig}>
                            {CurrentThemeComponent ? <CurrentThemeComponent /> : (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                    <p>Theme component not available.</p>
                                </div>
                            )}
                        </PreviewFrame>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LivePreviewPanel;
