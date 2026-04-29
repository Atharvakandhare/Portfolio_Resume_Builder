import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Wand2, Loader2, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { generateThemeConfig } from '../../utils/puterAI';
import { usePortfolio } from '../../context/PortfolioContext';
import { useNavigate } from 'react-router-dom';

export default function AiThemeGeneratorModal({ onClose }) {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const { setTheme, setCustomThemeConfig } = usePortfolio();
    const navigate = useNavigate();

    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        setIsGenerating(true);
        try {
            const config = await generateThemeConfig(prompt);

            // Mark as AI generated so UniversalTheme picks it up
            config.isAiGenerated = true;

            setCustomThemeConfig(config);
            setTheme('ai-generated');

            navigate('/editor');
        } catch (error) {
            console.error("Failed to generate theme:", error);
            alert("Failed to generate theme. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-200 dark:border-white/10"
            >
                <div className="p-6 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                            <Wand2 size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">AI Theme Architect</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <p className="text-slate-600 dark:text-gray-300">
                        Describe your dream portfolio style. Our AI will construct the colors, fonts, and layout based on your vision.
                    </p>

                    <div className="relative">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g. A futuristic cyberpunk dashboard with neon green accents, monospaced fonts, and a sidebar layout..."
                            className="w-full h-32 p-4 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none text-slate-900 dark:text-white"
                        />
                        <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                            {prompt.length} chars
                        </div>
                    </div>

                    <div className="bg-indigo-50 dark:bg-indigo-900/10 p-4 rounded-xl flex gap-3 items-start">
                        <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                        <div className="text-sm text-indigo-900 dark:text-indigo-200">
                            <p className="font-semibold mb-1">Pro Tip:</p>
                            <p>Mention specific styles (Minimalist, Brutalist, Corporate), distinct colors, or moods (Professional, Playful, Dark Mode).</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-gray-50 dark:bg-black/20 flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose} disabled={isGenerating}>Cancel</Button>
                    <Button
                        variant="gradient"
                        onClick={handleGenerate}
                        disabled={!prompt.trim() || isGenerating}
                        icon={isGenerating ? Loader2 : Wand2}
                        className={isGenerating ? "opacity-80" : ""}
                    >
                        {isGenerating ? 'Architecting...' : 'Generate Theme'}
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}
