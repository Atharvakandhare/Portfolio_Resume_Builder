import { useState } from 'react';
import { Sparkles, Loader2, X, AlertCircle } from 'lucide-react';
import { generateAIContent } from '../../utils/puterAI';
import { motion, AnimatePresence } from 'framer-motion';

export default function AIWriter({ onGenerate, type = 'bio' }) {
    const [isOpen, setIsOpen] = useState(false);
    const [keywords, setKeywords] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGenerate = async () => {
        if (!keywords.trim()) return;
        setLoading(true);
        setError(null);
        try {
            const content = await generateAIContent(type, keywords);
            onGenerate(content);
            setIsOpen(false);
            setKeywords('');
        } catch (error) {
            console.error("AI Generation failed", error);
            setError("Failed to generate content. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative inline-block">
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center space-x-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-full transition-colors"
                title="Generate with AI"
            >
                <Sparkles className="w-3 h-3" />
                <span>Magic Write</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute z-50 left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-indigo-100 p-4"
                    >
                        <div className="flex justify-between items-center mb-3">
                            <h4 className="text-sm font-semibold text-gray-900 flex items-center">
                                <Sparkles className="w-3 h-3 text-indigo-500 mr-2" />
                                AI Assistant
                            </h4>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <p className="text-xs text-gray-500 mb-3">
                            Enter a few keywords describing your {type === 'bio' ? 'professional background' : 'project'}. <br />
                            <span className="text-xs text-indigo-400 mt-1 inline-block">✨ Powered by Puter AI (GPT-4o)</span>
                        </p>

                        <textarea
                            value={keywords}
                            onChange={(e) => setKeywords(e.target.value)}
                            placeholder={type === 'bio' ? "e.g. React, Developer, 3 years exp..." : "e.g. E-commerce, payment integration, user auth..."}
                            className={`w-full text-gray-900 text-sm border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 mb-3 min-h-[80px] ${error ? 'border-red-300 focus:border-red-500' : ''}`}
                            autoFocus
                        />

                        {error && (
                            <div className="flex items-center gap-2 text-xs text-red-500 mb-3">
                                <AlertCircle className="w-3 h-3" />
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            onClick={handleGenerate}
                            disabled={loading || !keywords.trim()}
                            className="w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                'Generate'
                            )}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
