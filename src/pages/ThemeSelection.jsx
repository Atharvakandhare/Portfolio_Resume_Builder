import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useNavigate } from 'react-router-dom';
import { themes } from '../utils/themeConfig';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeRecommender from '../components/themes/ThemeRecommender';
import AiThemeGeneratorModal from '../components/modals/AiThemeGeneratorModal'; // Import
import { Button } from '../components/ui/Button';
import { Wand2, ArrowLeft, Palette, Layout } from 'lucide-react';

export default function ThemeSelection() {
    const { setTheme, projectType } = usePortfolio(); // Get projectType
    const navigate = useNavigate();
    const [showRecommender, setShowRecommender] = React.useState(false);
    const [showAiGenerator, setShowAiGenerator] = React.useState(false); // New State

    // Filter themes based on project type
    console.log('Project Type:', projectType);
    console.log('All Themes:', themes);
    const filteredThemes = themes.filter(t => {
        const match = t.type === 'both' || t.type === projectType;
        console.log(`Theme ${t.id} (${t.type}) match: ${match}`);
        return match;
    });
    console.log('Filtered Themes:', filteredThemes);

    const handleSelect = (themeId) => {
        if (themeId === 'ai-generated') {
            setShowAiGenerator(true);
            return;
        }
        setTheme(themeId);
        navigate('/editor');
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] p-6 md:p-12 relative overflow-hidden transition-colors duration-500">

            {/* Background Mesh */}
            <div className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none">
                <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <Button variant="ghost" size="sm" className="mb-6 -ml-4" onClick={() => navigate('/')} icon={ArrowLeft}>Back</Button>
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-4xl md:text-6xl font-heading font-bold mb-4 text-slate-900 dark:text-white"
                        >
                            Theme <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Gallery</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-slate-600 dark:text-gray-400 text-lg max-w-xl"
                        >
                            Select a starting point. Every theme is fully responsive and customizable.
                        </motion.p>
                    </div>

                    <Button
                        variant="gradient"
                        icon={Wand2}
                        onClick={() => setShowRecommender(true)}
                        className="shadow-xl shadow-indigo-500/20"
                    >
                        AI Theme Recommender
                    </Button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredThemes.map((theme, index) => (
                        <motion.div
                            key={theme.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -8 }}
                            className="group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden hover:border-indigo-500/30 dark:hover:border-indigo-400/30 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                            onClick={() => handleSelect(theme.id)}
                        >
                            {/* Preview Area */}
                            <div className={clsx("h-56 relative overflow-hidden bg-gradient-to-br transition-all duration-500", theme.color)}>
                                <div className="absolute inset-0 bg-white/10 dark:bg-black/10 group-hover:bg-transparent transition-colors" />

                                {/* Mock UI Elements for visual interest */}
                                <div className="absolute inset-8 bg-white/20 backdrop-blur-md rounded-xl border border-white/20 shadow-lg transform group-hover:scale-105 transition-transform duration-500 flex flex-col p-4 gap-2">
                                    <div className="w-12 h-12 rounded-full bg-white/30 mb-2"></div>
                                    <div className="h-2 w-2/3 bg-white/40 rounded-full"></div>
                                    <div className="h-2 w-1/2 bg-white/30 rounded-full"></div>

                                    <div className="mt-auto flex gap-2">
                                        <div className="h-8 w-8 rounded-lg bg-white/20"></div>
                                        <div className="h-8 w-8 rounded-lg bg-white/20"></div>
                                    </div>
                                </div>

                                <div className="absolute bottom-4 right-4 p-2 bg-black/20 backdrop-blur-md rounded-lg text-white">
                                    <theme.icon className="w-5 h-5" />
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{theme.name}</h3>
                                    <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                                        {theme.category}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-500 dark:text-gray-400 line-clamp-2 mb-6 h-10 leading-relaxed">
                                    {theme.description}
                                </p>
                                <div className="flex items-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                                    Use Template <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Recommender Modal */}
            <AnimatePresence>
                {showRecommender && (
                    <ThemeRecommender
                        onSelectTheme={handleSelect}
                        onClose={() => setShowRecommender(false)}
                    />
                )}
            </AnimatePresence>

            {/* AI Generator Modal */}
            <AnimatePresence>
                {showAiGenerator && (
                    <AiThemeGeneratorModal
                        onClose={() => setShowAiGenerator(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
