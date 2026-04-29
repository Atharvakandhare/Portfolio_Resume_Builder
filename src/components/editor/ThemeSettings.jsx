import { usePortfolio } from '../../context/PortfolioContext';
import { Check } from 'lucide-react';
import clsx from 'clsx';

export default function ThemeSettings() {
    const { customThemeConfig, setCustomThemeConfig, colorSchemes, selectedColor, setSelectedColor } = usePortfolio();

    const updateConfig = (key, value) => {
        setCustomThemeConfig(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Color Palette */}
            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold font-heading mb-6 text-slate-900 dark:text-white">Color Palette</h3>
                <div className="flex flex-wrap gap-4">
                    {Object.keys(colorSchemes).map(color => (
                        <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={clsx(
                                "relative flex flex-col items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300",
                                "hover:scale-105 active:scale-95",
                                userSelectedColor(color, selectedColor)
                            )}
                        >
                            <div className={clsx("w-8 h-8 rounded-full shadow-lg", colorSchemes[color].primary)} />
                            {selectedColor === color && (
                                <div className="absolute top-1 right-1 bg-white text-black rounded-full p-0.5 shadow-sm">
                                    <Check className="w-3 h-3" />
                                </div>
                            )}
                            <span className={clsx("text-[10px] font-medium mt-1", selectedColor === color ? 'text-indigo-600 dark:text-white' : 'text-gray-500')}>
                                {colorSchemes[color].name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Typography */}
            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold font-heading mb-6 text-slate-900 dark:text-white">Typography</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {['sans', 'serif', 'mono'].map(font => (
                        <button
                            key={font}
                            onClick={() => updateConfig('font', font)}
                            className={clsx(
                                "px-4 py-4 border rounded-xl text-left transition-all duration-300",
                                customThemeConfig.font === font
                                    ? "bg-indigo-50 dark:bg-white/10 border-indigo-200 dark:border-white/30 ring-1 ring-indigo-500 dark:ring-white/20"
                                    : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10"
                            )}
                        >
                            <span className={clsx(
                                "block text-lg font-medium mb-1",
                                font === 'sans' ? 'font-sans' : font === 'serif' ? 'font-serif' : 'font-mono',
                                customThemeConfig.font === font ? "text-indigo-700 dark:text-white" : "text-slate-700 dark:text-slate-200"
                            )}>
                                {font === 'sans' ? 'Modern Sans' : font === 'serif' ? 'Elegant Serif' : 'Tech Mono'}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">The quick brown fox jumps over the lazy dog.</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Border Radius */}
            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold font-heading mb-6 text-slate-900 dark:text-white">Border Radius</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                        { id: 'rounded-none', label: 'Sharp' },
                        { id: 'rounded-lg', label: 'Soft' },
                        { id: 'rounded-2xl', label: 'Round' }
                    ].map(radius => (
                        <button
                            key={radius.id}
                            onClick={() => updateConfig('borderRadius', radius.id)}
                            className={clsx(
                                "px-4 py-4 border rounded-xl text-left transition-all duration-300 group",
                                customThemeConfig.borderRadius === radius.id
                                    ? "bg-indigo-50 dark:bg-white/10 border-indigo-200 dark:border-white/30"
                                    : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10"
                            )}
                        >
                            <span className={clsx("block text-sm font-medium mb-3", customThemeConfig.borderRadius === radius.id ? "text-indigo-700 dark:text-white" : "text-slate-700 dark:text-slate-200")}>{radius.label}</span>
                            <div className={clsx("w-full h-8 transition-colors", radius.id, customThemeConfig.borderRadius === radius.id ? "bg-indigo-200 dark:bg-white/20" : "bg-gray-200 dark:bg-white/10 group-hover:bg-gray-300 dark:group-hover:bg-white/20")}></div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Layout Density */}
            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold font-heading mb-6 text-slate-900 dark:text-white">Layout Density</h3>
                <div className="grid grid-cols-2 gap-4">
                    {['comfortable', 'compact'].map(density => (
                        <button
                            key={density}
                            onClick={() => updateConfig('density', density)}
                            className={clsx(
                                "px-4 py-4 border rounded-xl text-left transition-all duration-300",
                                customThemeConfig.density === density
                                    ? "bg-indigo-50 dark:bg-white/10 border-indigo-200 dark:border-white/30"
                                    : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10"
                            )}
                        >
                            <span className={clsx("block text-sm font-medium capitalize mb-1", customThemeConfig.density === density ? "text-indigo-700 dark:text-white" : "text-slate-700 dark:text-slate-200")}>{density}</span>
                            <div className="space-y-2">
                                <div className={clsx("w-full rounded", density === 'compact' ? 'h-1' : 'h-2', customThemeConfig.density === density ? "bg-indigo-200 dark:bg-white/20" : "bg-gray-200 dark:bg-white/20")} />
                                <div className={clsx("w-2/3 rounded", density === 'compact' ? 'h-1' : 'h-2', customThemeConfig.density === density ? "bg-indigo-200 dark:bg-white/20" : "bg-gray-200 dark:bg-white/20")} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Helper to determine active state styles
function userSelectedColor(color, selected) {
    return selected === color
        ? "bg-indigo-50 dark:bg-white/10 border border-indigo-200 dark:border-white/20 ring-1 ring-indigo-500 dark:ring-white/10"
        : "bg-transparent border border-transparent hover:bg-gray-50 dark:hover:bg-white/5";
}
