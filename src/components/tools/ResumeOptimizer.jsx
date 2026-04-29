
import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { generateTargetedResume } from '../../utils/puterAI';

import { Sparkles, Wand2, ArrowRight, CheckCircle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ResumeOptimizer() {
    const { userData, updateUserData, setTheme } = usePortfolio();
    const navigate = useNavigate();

    const [builderContext, setBuilderContext] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Auto-fill context with current data
    useEffect(() => {
        if (!builderContext && userData.experience.length > 0) {
            // Create a rich context string from existing data
            const contextStart = [
                `Current Role: ${userData.experience[0]?.role} at ${userData.experience[0]?.company} `,
                `Summary: ${userData.about} `,
                `Top Skills: ${userData.skills.join(', ')} `
            ].join('\n');
            setBuilderContext(contextStart);
        }
    }, [userData]);

    const handleOptimize = async () => {
        if (!builderContext.trim()) {
            alert("Please ensure there is some profile data to optimize.");
            return;
        }
        setIsGenerating(true);
        setIsSuccess(false);

        try {
            // Pass empty string for Job Description to trigger "General Optimization" mode
            const optimizedData = await generateTargetedResume(userData, '', builderContext);

            // Merge optimized data safely
            const newUserData = {
                ...userData,
                ...optimizedData,
                links: userData.links,
                education: userData.education
            };

            updateUserData(newUserData);
            setTheme('ats'); // Switch to ATS theme automatically
            setIsSuccess(true);

        } catch (error) {
            console.error(error);
            alert("Optimization failed: " + error.message);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn p-6">
            <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 mb-2">
                    <Wand2 className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold font-heading text-gray-900 dark:text-white">AI Resume Optimizer</h2>
                <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                    Transform your profile into a professional, ATS-ready resume in one click.
                    Our AI will polish your language, use strong action verbs, and ensure standardized formatting.
                </p>
            </div>

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-8 shadow-sm">

                {!isSuccess ? (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Your Profile Context (Editable)
                            </label>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                We extracted this from your current profile. You can add more notes here (e.g., "Emphasize my leadership in X project").
                            </p>
                            <textarea
                                value={builderContext}
                                onChange={(e) => setBuilderContext(e.target.value)}
                                className="w-full h-48 p-4 border border-gray-300 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm bg-gray-50 dark:bg-black/20 dark:text-white resize-none"
                                placeholder="Paste your resume content or type rough notes..."
                            />
                        </div>

                        <div className="flex justify-center pt-4">
                            <button
                                onClick={handleOptimize}
                                disabled={isGenerating || !builderContext.trim()}
                                className="group relative inline-flex items-center px-8 py-4 text-lg font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                            >
                                {isGenerating ? (
                                    <>
                                        <Sparkles className="animate-spin mr-3 h-5 w-5" />
                                        Optimizing Profile...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="mr-3 h-5 w-5" />
                                        Optimize My Resume
                                    </>
                                )}
                            </button>
                        </div>

                        <p className="text-center text-xs text-gray-400 mt-4">
                            This will update your profile data and switch your theme to "ATS Standard".
                        </p>
                    </div>
                ) : (
                    <div className="text-center space-y-6 animate-scaleIn">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                            <CheckCircle className="w-10 h-10" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Profile Optimized!</h3>
                            <p className="text-gray-500 dark:text-gray-400 mt-2">
                                Your generic, high-impact resume is ready.
                            </p>
                        </div>

                        <div className="flex justify-center gap-4 pt-4">
                            <button
                                onClick={() => setIsSuccess(false)}
                                className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors"
                            >
                                Edit / Retry
                            </button>
                            <button
                                onClick={() => navigate('/preview')}
                                className="inline-flex items-center px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md transition-all font-medium"
                            >
                                View Resume
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/5">
                    <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <FileText className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">Clean Format</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Automatically applies a text-only, parseable layout.</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/5">
                    <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">Action Verbs</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Rewrites passive descriptions into active achievements.</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/5">
                    <div className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">ATS Ready</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Optimized for bot readability and standard compliance.</p>
                </div>
            </div>
        </div>
    );
}

// Add simple animations via Tailwind config or inline style if needed,

