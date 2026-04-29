import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, Sparkles, Filter, Layout, FileText, Monitor, Wand2 } from 'lucide-react';
import { sampleTemplates } from '../data/sampleTemplates';
import { usePortfolio } from '../context/PortfolioContext';
import { Button } from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';
import AiThemeGeneratorModal from '../components/modals/AiThemeGeneratorModal';
import clsx from 'clsx';

export default function TemplateGallery() {
    const navigate = useNavigate();
    const { setUserData, setTheme, setCustomThemeConfig, setSelectedColor, setProjectType } = usePortfolio();
    const [filter, setFilter] = useState('all'); // 'all', 'resume', 'portfolio'
    const [showAiGenerator, setShowAiGenerator] = useState(false);

    const filteredTemplates = sampleTemplates.filter(t => filter === 'all' || t.type === filter);

    const handleUseTemplate = (template) => {
        setUserData(template.userData);
        setTheme(template.themeConfig.theme);
        setCustomThemeConfig({
            layout: template.themeConfig.layout,
            font: template.themeConfig.font,
            borderRadius: template.themeConfig.borderRadius,
            density: template.themeConfig.density,
            shadow: 'shadow-xl'
        });
        setSelectedColor(template.themeConfig.color);
        setProjectType(template.type);
        navigate('/editor');
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] transition-colors duration-500 relative overflow-hidden">

            {/* Background Mesh */}
            <div className="absolute inset-0 opacity-40 dark:opacity-20 pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
                {/* Header */}
                <div className="flex justify-between items-center mb-12">
                    <Button variant="ghost" onClick={() => navigate('/selection')} icon={ArrowLeft}>
                        Back
                    </Button>
                    <ThemeToggle />
                </div>

                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-6"
                    >
                        <Sparkles className="w-3 h-3" />
                        Professional Samples
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-heading font-bold mb-6 text-slate-900 dark:text-white"
                    >
                        Start with a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Template</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 dark:text-gray-400"
                    >
                        Choose a pre-filled template to jumpstart your portfolio or resume. You can fully customize distinct details later.
                    </motion.p>
                </div>

                {/* Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center mb-12"
                >
                    <div className="p-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl inline-flex shadow-sm gap-1 backdrop-blur-md">
                        {[
                            { id: 'all', label: 'All Templates', icon: Layout },
                            { id: 'resume', label: 'Resumes', icon: FileText },
                            { id: 'portfolio', label: 'Portfolios', icon: Monitor }
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setFilter(tab.id)}
                                className={clsx(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
                                    filter === tab.id
                                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md"
                                        : "text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/10"
                                )}
                            >
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* AI Theme Card - Modern Redesign */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        onClick={() => setShowAiGenerator(true)}
                        className="group relative h-full min-h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 border border-indigo-500/20 hover:border-indigo-400/50 hover:shadow-indigo-500/20"
                    >
                        {/* Dynamic Background */}
                        <div className="absolute inset-0 bg-slate-950">
                            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-600/30 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-500/40 transition-colors duration-500" />
                            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 group-hover:bg-purple-500/30 transition-colors duration-500" />

                            {/* Grid Pattern Overlay */}
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
                            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px]"></div>
                        </div>

                        {/* Content Container */}
                        <div className="relative h-full flex flex-col z-10">
                            {/* Icon Section */}
                            <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
                                <div className="relative">
                                    {/* Glowing Ring */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 animate-pulse transition-opacity" />

                                    <div className="relative w-24 h-24 rounded-full bg-slate-900/50 backdrop-blur-2xl border border-white/10 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                                        <Wand2 className="w-10 h-10 text-transparent bg-clip-text bg-gradient-to-tr from-indigo-400 to-purple-400 drop-shadow-lg" />

                                        {/* Floating Sparkles */}
                                        <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-300 animate-bounce delay-100 opacity-80" />
                                        <Sparkles className="absolute bottom-0 -left-2 w-4 h-4 text-cyan-300 animate-pulse delay-700 opacity-60" />
                                    </div>
                                </div>
                                <div className="absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-300 shadow-inner backdrop-blur-md">
                                    AI Powered
                                </div>
                            </div>

                            {/* Text Section (Glass Pane) */}
                            <div className="p-8 bg-white/5 backdrop-blur-xl border-t border-white/5 flex flex-col gap-4 group-hover:bg-white/10 transition-colors duration-300">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-white transition-all">
                                        AI Architect
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Turn your imagination into reality. Generate a completely unique, production-ready portfolio theme in seconds.
                                    </p>
                                </div>

                                <button className="mt-2 w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold tracking-wide shadow-lg shadow-indigo-900/20 group-hover:shadow-indigo-500/30 group-hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                                    <Wand2 className="w-4 h-4" />
                                    <span>Generate Magic</span>
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    <AnimatePresence mode="popLayout">
                        {filteredTemplates.map((template) => (
                            <motion.div
                                key={template.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                whileHover={{ y: -8 }}
                                className="group bg-white dark:bg-white/5 rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 hover:border-indigo-500/30 dark:hover:border-indigo-400/30 hover:shadow-2xl transition-all duration-300 flex flex-col"
                            >
                                {/* Preview Area */}
                                <div className={clsx(
                                    "h-56 relative overflow-hidden transition-colors duration-500",
                                    template.themeConfig.color === 'blue' ? 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10' : '',
                                    template.themeConfig.color === 'purple' ? 'bg-gradient-to-br from-purple-500/10 to-indigo-500/10' : '',
                                    template.themeConfig.color === 'rose' ? 'bg-gradient-to-br from-rose-500/10 to-orange-500/10' : '',
                                    template.themeConfig.color === 'emerald' ? 'bg-gradient-to-br from-emerald-500/10 to-teal-500/10' : ''
                                )}>
                                    <div className="absolute inset-0 bg-white/20 dark:bg-white/5 backdrop-blur-sm group-hover:backdrop-blur-none transition-all duration-500" />

                                    {/* Abstract UI Representation */}
                                    <div className="absolute inset-x-8 top-8 bottom-0 bg-white dark:bg-[#1a1a1c] rounded-t-xl shadow-2xl transform translate-y-4 group-hover:translate-y-2 transition-transform duration-500 p-4 border border-gray-100 dark:border-white/10">
                                        <div className="w-1/3 h-2 bg-gray-200 dark:bg-white/20 rounded mb-4" />
                                        <div className="space-y-2">
                                            <div className="w-full h-1.5 bg-gray-100 dark:bg-white/10 rounded" />
                                            <div className="w-full h-1.5 bg-gray-100 dark:bg-white/10 rounded" />
                                            <div className="w-2/3 h-1.5 bg-gray-100 dark:bg-white/10 rounded" />
                                        </div>
                                        <div className="mt-6 flex gap-2">
                                            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10" />
                                            <div className="flex-1 space-y-2">
                                                <div className="w-full h-1.5 bg-gray-100 dark:bg-white/10 rounded" />
                                                <div className="w-1/2 h-1.5 bg-gray-100 dark:bg-white/10 rounded" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Type Badge */}
                                    <div className="absolute top-4 right-4">
                                        <span className={clsx(
                                            "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md shadow-sm",
                                            template.type === 'resume'
                                                ? "bg-rose-50/80 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-100 dark:border-rose-500/20"
                                                : "bg-indigo-50/80 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border-indigo-100 dark:border-indigo-500/20"
                                        )}>
                                            {template.type}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col relative z-10 bg-white/50 dark:bg-white/5 backdrop-blur-xl">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{template.name}</h3>
                                    <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                                        {template.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-6">
                                        <span className="px-2 py-1 bg-slate-100 dark:bg-white/10 rounded border border-slate-200 dark:border-white/10">
                                            {template.themeConfig.theme}
                                        </span>
                                        <span className="px-2 py-1 bg-slate-100 dark:bg-white/10 rounded border border-slate-200 dark:border-white/10">
                                            {template.themeConfig.font}
                                        </span>
                                    </div>

                                    <Button
                                        onClick={() => handleUseTemplate(template)}
                                        variant="gradient"
                                        className="w-full justify-center group-hover:scale-[1.02]"
                                    >
                                        Use this Template
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
                {/* AI Generator Modal */}
                <AnimatePresence>
                    {showAiGenerator && (
                        <AiThemeGeneratorModal
                            onClose={() => setShowAiGenerator(false)}
                        />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
