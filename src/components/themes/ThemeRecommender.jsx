import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Brain, ArrowRight, RefreshCcw, Sparkles, Wand2 } from 'lucide-react';
import { themes } from '../../utils/themeConfig';
import clsx from 'clsx';

const questions = [
    {
        id: 1,
        text: "What best describes your profession or the purpose of this portfolio?",
        options: [
            { text: "Software Developer / Engineer", categories: ['Developer'], weight: 3 },
            { text: "Designer / Artist / Creative", categories: ['Creative', 'Trend'], weight: 2 },
            { text: "Business / Corporate / Academic", categories: ['Professional', 'Minimal'], weight: 3 },
            { text: "Content Creator / Writer", categories: ['Minimal', 'Layout'], weight: 2 },
        ]
    },
    {
        id: 2,
        text: "How would you describe your personal style?",
        options: [
            { text: "Clean, organized, and distraction-free", categories: ['Minimal', 'Professional'], weight: 2 },
            { text: "Bold, colorful, and expressive", categories: ['Trend', 'Creative'], weight: 2 },
            { text: "Tech-savvy, geeky, or retro", categories: ['Developer', 'Retro'], weight: 3 },
            { text: "Modern, sleek, and polished", categories: ['Trend', 'Layout'], weight: 2 },
        ]
    },
    {
        id: 3,
        text: "What kind of first impression do you want to make?",
        options: [
            { text: "Professional and trustworthy", categories: ['Professional'], weight: 3 },
            { text: "Innovative and cutting-edge", categories: ['Trend', 'Creative'], weight: 2 },
            { text: "Unique and memorable", categories: ['Creative', 'Retro'], weight: 2 },
            { text: "Simple and easy to read", categories: ['Minimal', 'Layout'], weight: 2 },
        ]
    },
    {
        id: 4,
        text: "How much content (projects, blogs) do you plan to showcase?",
        options: [
            { text: "Just the essentials (One page)", categories: ['Layout', 'Minimal'], weight: 1 },
            { text: "A moderate amount", categories: ['Trend', 'Professional'], weight: 1 },
            { text: "A lot of detailed content", categories: ['Creative', 'Layout'], weight: 2 },
        ]
    }
];

export default function ThemeRecommender({ onSelectTheme, onClose }) {
    const { setCustomThemeConfig, setTheme } = usePortfolio();
    const [step, setStep] = useState(0); // 0: Intro, 1-N: Questions, N+1: Results
    const [scores, setScores] = useState({});
    const [answers, setAnswers] = useState([]); // Store plain answers for generation logic

    const handleStart = () => setStep(1);

    const handleAnswer = (option) => {
        const newScores = { ...scores };

        // Boost themes based on categories
        themes.forEach(theme => {
            if (option.categories.includes(theme.category)) {
                newScores[theme.id] = (newScores[theme.id] || 0) + option.weight;
            }
            // Minor boost for secondary matches or specific keywords could be added here
        });

        setAnswers([...answers, option]);
        setScores(newScores);

        if (step < questions.length) {
            setStep(step + 1);
        } else {
            setStep('results');
        }
    };

    const getRecommendations = () => {
        return themes
            .map(theme => ({
                ...theme,
                score: scores[theme.id] || 0
            }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
    };

    const handleGenerateCustom = () => {
        // Simple logic to derive config from top categories
        // We look at the accumulated scores for categories indirectly via themes or just use the answers

        const topCategory = Object.entries(scores)
            .sort(([, a], [, b]) => b - a)[0][0] || 'modern';

        // Find the theme object to get its category
        const winningTheme = themes.find(t => t.id === topCategory);
        const category = winningTheme ? winningTheme.category : 'Trend';

        let config = {
            layout: 'modern',
            font: 'sans',
            borderRadius: 'rounded-2xl',
            shadow: 'shadow-xl',
            density: 'comfortable',
        };

        switch (category) {
            case 'Professional':
                config.layout = 'sidebar';
                config.font = 'serif';
                config.borderRadius = 'rounded-lg';
                config.shadow = 'shadow-md';
                config.density = 'compact';
                break;
            case 'Minimal':
                config.layout = 'minimalist';
                config.font = 'sans';
                config.borderRadius = 'rounded-none';
                config.shadow = 'shadow-none';
                break;
            case 'Developer':
                config.layout = 'modern';
                config.font = 'mono';
                config.borderRadius = 'rounded-lg';
                config.shadow = 'shadow-xl';
                config.density = 'compact';
                break;
            case 'Creative':
            case 'Trend':
            default:
                config.layout = 'modern';
                config.font = 'sans';
                config.borderRadius = 'rounded-2xl';
                config.shadow = 'shadow-2xl';
                config.density = 'comfortable';
                break;
        }

        setCustomThemeConfig(config);
        onSelectTheme('generated');
    };

    const reset = () => {
        setStep(0);
        setScores({});
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-6 h-6" />
                        <h2 className="text-xl font-bold">Theme Assistant</h2>
                    </div>
                    <button onClick={onClose} className="text-white/80 hover:text-white">✕</button>
                </div>

                {/* Content */}
                <div className="p-8 overflow-y-auto flex-1">
                    <AnimatePresence mode="wait">
                        {step === 0 && (
                            <motion.div
                                key="intro"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="text-center py-8"
                            >
                                <Brain className="w-16 h-16 text-indigo-500 mx-auto mb-6" />
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Let's find your perfect look</h3>
                                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                    Answer a few quick questions about your profession and style, and we'll recommend the best themes for your portfolio.
                                </p>
                                <button
                                    onClick={handleStart}
                                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                >
                                    Start Questionnaire
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </button>
                            </motion.div>
                        )}

                        {typeof step === 'number' && step > 0 && (
                            <motion.div
                                key={`q-${step}`}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                            >
                                <div className="mb-4 text-sm font-medium text-indigo-600">
                                    Question {step} of {questions.length}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-6">
                                    {questions[step - 1].text}
                                </h3>
                                <div className="grid gap-3">
                                    {questions[step - 1].options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleAnswer(option)}
                                            className="text-left p-4 rounded-xl border border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 group"
                                        >
                                            <span className="font-medium text-gray-700 group-hover:text-indigo-700">
                                                {option.text}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 'results' && (
                            <motion.div
                                key="results"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-full"
                            >
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                                    We found these matches for you!
                                </h3>

                                {/* Custom Theme Call to Action */}
                                <div className="mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-1 shadow-lg transform hover:-translate-y-1 transition-transform">
                                    <div className="bg-white rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full">
                                                <Wand2 className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 text-lg">Generate Custom Theme</h4>
                                                <p className="text-gray-500 text-sm">Create a unique unique layout based on your answers.</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={handleGenerateCustom}
                                            className="whitespace-nowrap px-6 py-2.5 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors shadow-md"
                                        >
                                            Generate & Apply
                                        </button>
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3">
                                    {getRecommendations().map((theme, idx) => (
                                        <div
                                            key={theme.id}
                                            className="relative bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer group flex flex-col h-full"
                                            onClick={() => onSelectTheme(theme.id)}
                                        >
                                            {idx === 0 && (
                                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm z-10">
                                                    Best Match
                                                </div>
                                            )}
                                            <div className={clsx("h-24 rounded-lg bg-gradient-to-br mb-4 flex items-center justify-center shrink-0", theme.color)}>
                                                <theme.icon className="w-8 h-8 text-white/90" />
                                            </div>
                                            <div className="flex-1 flex flex-col">
                                                <h4 className="font-bold text-gray-900 mb-1">{theme.name}</h4>
                                                <p className="text-sm text-gray-500 line-clamp-2">{theme.description}</p>
                                            </div>
                                            <button className="mt-4 w-full py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                                Select
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <button
                                        onClick={reset}
                                        className="text-gray-500 hover:text-gray-700 text-sm font-medium flex items-center justify-center mx-auto gap-2"
                                    >
                                        <RefreshCcw className="w-4 h-4" />
                                        Start Over
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}
