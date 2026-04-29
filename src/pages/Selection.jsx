import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Briefcase, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Button } from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';

export default function Selection() {
    const navigate = useNavigate();
    const { resetData, setProjectType } = usePortfolio();

    const handleSelect = (type) => {
        resetData();
        setProjectType(type);
        navigate('/editor');
    };

    const ChoiceCard = ({ title, desc, icon: Icon, type, features, color }) => (
        <motion.div
            className="group relative flex flex-col p-8 md:p-10 h-full rounded-[2rem] border border-white/20 bg-white/40 dark:bg-white/5 backdrop-blur-xl hover:border-indigo-500/30 dark:hover:border-indigo-400/30 transition-all duration-500 cursor-pointer overflow-hidden"
            whileHover={{ y: -8 }}
            onClick={() => handleSelect(type)}
        >
            {/* Hover Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

            <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                    <div className="p-4 rounded-2xl bg-white dark:bg-white/10 shadow-lg ring-1 ring-black/5 dark:ring-white/10 group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-colors duration-300">
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white" />
                    </div>
                </div>

                <h2 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white tracking-tight">{title}</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 text-lg">
                    {desc}
                </p>

                <div className="mt-auto space-y-3">
                    {features.map((feature, i) => (
                        <div key={i} className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400">
                            <CheckCircle2 className="w-4 h-4 mr-2 text-indigo-500" />
                            {feature}
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-50 dark:bg-[#0a0a0c] transition-colors duration-500">
            {/* Animated Background Mesh */}
            <div className="absolute inset-0 opacity-40 dark:opacity-20 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[100px]" />
                <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-blue-500/20 rounded-full blur-[80px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 min-h-screen flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center mb-16 md:mb-24">
                    <Button variant="ghost" className="hover:bg-white/50 dark:hover:bg-white/10" onClick={() => navigate('/')} icon={ArrowLeft}>
                        Back
                    </Button>
                    <ThemeToggle />
                </div>

                <div className="flex-1 flex flex-col items-center justify-center -mt-20">
                    <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-4"
                        >
                            <Sparkles className="w-3 h-3" />
                            Start Building
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-bold font-heading text-slate-900 dark:text-white tracking-tight mb-6"
                        >
                            Choose your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Path</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-slate-600 dark:text-slate-400"
                        >
                            Select the type of project you want to create. We'll configure the workspace for you.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                            <ChoiceCard
                                title="Resume / CV"
                                desc="Build a professional, text-first document optimized for ATS systems and PDF export."
                                icon={FileText}
                                type="resume"
                                color="from-rose-500/10 to-orange-500/10"
                                features={['ATS-Friendly Templates', 'PDF Export', 'Keyword Optimization', 'Clean Typography']}
                            />
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                            <ChoiceCard
                                title="Web Portfolio"
                                desc="Create a stunning personal website with rich interactions, galleries, and dark mode."
                                icon={Briefcase}
                                type="portfolio"
                                color="from-indigo-500/10 to-purple-500/10"
                                features={['Responsive Design', 'Live Web Preview', 'SEO Tools', 'Interactive Components']}
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
