import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useNavigate } from 'react-router-dom';

import ProfilePhotoUpload from '../components/ui/ProfilePhotoUpload';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronRight, Save, Camera, Download, Monitor, User, Briefcase, GraduationCap, Layout, PenTool, Search, FileText, Menu, X, Wand2 } from 'lucide-react';
import clsx from 'clsx';
import QuizOnboarding from '../components/onboarding/QuizOnboarding';
import SEOSettings from '../components/editor/SEOSettings';
import LivePreviewPanel from '../components/editor/LivePreviewPanel';
import ThemeSettings from '../components/editor/ThemeSettings';
import PersonalDetailsForm from '../components/forms/PersonalDetailsForm';
import SkillsEducationForm from '../components/forms/SkillsEducationForm';
import ExperienceForm from '../components/forms/ExperienceForm';
import ProjectsForm from '../components/forms/ProjectsForm';
import ResumeOptimizer from '../components/tools/ResumeOptimizer';
import { Button } from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';

export default function DataInput() {
    const {
        userData, projectType // Get projectType
    } = usePortfolio();

    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('personal');
    const [showQuiz, setShowQuiz] = useState(true);
    const [showLivePreview, setShowLivePreview] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const allTabs = [
        { id: 'personal', label: 'Personal Info', icon: User },
        { id: 'skills', label: 'Skills & Education', icon: GraduationCap },
        { id: 'experience', label: 'Experience', icon: Briefcase },
        { id: 'projects', label: 'Projects', icon: Layout },
        { id: 'design', label: 'Design & Theme', icon: PenTool },
        { id: 'seo', label: 'SEO Settings', icon: Search },
        { id: 'ats', label: 'ATS Scanner', icon: FileText },
    ];

    // Filter tabs based on project type
    const tabs = allTabs.filter(tab => {
        if (projectType === 'resume') {
            // Resumes don't need SEO settings
            if (tab.id === 'seo') return false;
            // Rename ATS to Optimizer
            if (tab.id === 'ats') {
                tab.label = 'Resume Optimizer';
                tab.icon = Wand2; // Use Wand icon
            }
        }

        if (projectType === 'portfolio') {
            // Portfolios don't need ATS optimizer (Resume specific)
            if (tab.id === 'ats') return false;
        }

        return true;
    });

    const handleNext = () => {
        const currentIndex = tabs.findIndex(t => t.id === activeTab);
        if (currentIndex < tabs.length - 1) {
            setActiveTab(tabs[currentIndex + 1].id);
            window.scrollTo(0, 0);
        } else {
            navigate('/preview');
        }
    };

    if (showQuiz) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-12 md:pt-20 pb-12 transition-colors duration-300">
                <QuizOnboarding
                    onComplete={() => setShowQuiz(false)}
                    onSkip={() => setShowQuiz(false)}
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col md:flex-row overflow-hidden relative transition-colors duration-300">

            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-900/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-purple-500/10 dark:bg-purple-900/20 rounded-full blur-[100px]" />
            </div>

            {/* Mobile Header */}
            <div className="md:hidden flex justify-between items-center p-4 border-b border-gray-200 dark:border-white/10 glass-panel z-50">
                <span className="font-heading font-bold text-slate-900 dark:text-white">FolioBuilder</span>
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-900 dark:text-white">
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Sidebar Navigation */}
            <motion.aside
                initial={false}
                animate={{ x: mobileMenuOpen ? 0 : 0 }}
                className={clsx(
                    "fixed inset-y-0 left-0 z-40 w-64 glass-panel border-r border-gray-200 dark:border-white/10 transform transition-transform duration-300 md:translate-x-0 md:static md:block",
                    mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="p-6">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 font-heading font-bold text-xl">
                            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white">
                                <Monitor className="w-4 h-4 fill-current" />
                            </div>
                            <span className="text-slate-900 dark:text-white">Folio<span className="text-slate-400 dark:text-white/50">Builder</span></span>
                        </div>
                        <div className="hidden md:block">
                            <ThemeToggle />
                        </div>
                    </div>

                    <nav className="space-y-2">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false); }}
                                    className={clsx(
                                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                                            : "text-gray-600 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                                    )}
                                >
                                    <Icon className={clsx("w-5 h-5", isActive ? "text-white" : "text-gray-500 group-hover:text-slate-900 dark:group-hover:text-white")} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-4 border-t border-gray-200 dark:border-white/10 bg-white/50 dark:bg-black/20 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white">
                            {userData.fullName ? userData.fullName[0] : 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate text-slate-900 dark:text-white">{userData.fullName || 'User'}</p>
                            <p className="text-xs text-gray-500 truncate">{projectType}</p>
                        </div>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto h-screen relative z-10 flex flex-col md:flex-row">

                {/* Editor Panel */}
                <div className={clsx(
                    "flex-1 p-4 md:p-8 transition-all duration-300 pb-32",
                    showLivePreview ? "md:w-1/2" : "w-full max-w-4xl mx-auto"
                )}>
                    {/* Toolbar */}
                    <div className="flex justify-between items-center mb-8 sticky top-0 md:relative z-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm p-4 -mx-4 md:bg-transparent md:p-0 md:m-0 rounded-xl">
                        <h2 className="text-2xl font-bold font-heading text-slate-900 dark:text-white">{tabs.find(t => t.id === activeTab)?.label}</h2>

                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowLivePreview(!showLivePreview)}
                                className="hidden md:flex"
                                icon={Monitor}
                            >
                                {showLivePreview ? 'Hide Preview' : 'Preview'}
                            </Button>
                            <Button
                                variant="gradient"
                                size="sm"
                                onClick={() => navigate('/preview')}
                                icon={Save}
                            >
                                Finish
                            </Button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl dark:shadow-none"
                        >
                            {activeTab === 'personal' && (
                                <div className="space-y-8">
                                    <div className="flex justify-center">
                                        <ProfilePhotoUpload />
                                    </div>
                                    <PersonalDetailsForm />
                                </div>
                            )}

                            {activeTab === 'skills' && <SkillsEducationForm />}
                            {activeTab === 'experience' && <ExperienceForm />}
                            {activeTab === 'projects' && <ProjectsForm />}
                            {activeTab === 'design' && <ThemeSettings />}
                            {activeTab === 'seo' && <SEOSettings />}
                            {activeTab === 'ats' && <ResumeOptimizer />}

                            <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                                <Button onClick={handleNext} size="lg">
                                    {activeTab === 'ats' ? 'Finish' : 'Next Step'}
                                    <ChevronRight className="w-5 h-5 ml-2" />
                                </Button>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Live Preview Panel (Right Side) */}
                {showLivePreview && (
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="hidden md:block w-1/2 border-l border-white/10 bg-black/50 overflow-hidden sticky top-0 h-screen"
                    >
                        <div className="h-full overflow-hidden">
                            <LivePreviewPanel />
                        </div>
                    </motion.div>
                )}
            </main>
        </div>
    );
}
