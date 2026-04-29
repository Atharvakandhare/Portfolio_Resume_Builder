import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Layout, Share2, Palette } from 'lucide-react';
import { Button } from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';

// Animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen overflow-hidden bg-gray-50 dark:bg-slate-950 transition-colors duration-300">

            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-400/20 dark:bg-purple-600/30 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }} />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-400/20 dark:bg-indigo-600/20 rounded-full blur-[150px] mix-blend-multiply dark:mix-blend-screen" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">

                {/* Navigation / Header */}
                <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-heading font-bold text-xl tracking-tighter">
                        <div className="w-8 h-8 bg-indigo-600 dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-black">
                            <Zap className="w-5 h-5 fill-current" />
                        </div>
                        <span className="text-slate-900 dark:text-white">Folio<span className="text-slate-400 dark:text-white/50">Builder</span></span>
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <Button variant="ghost" size="sm" onClick={() => navigate('/selection')}>Sign In</Button>
                    </div>
                </nav>

                {/* Hero Section */}
                <motion.div
                    className="max-w-4xl mx-auto text-center mt-8 md:mt-12"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-indigo-600 dark:text-indigo-300 mb-6 backdrop-blur-md">
                        <Sparkles className="w-4 h-4" />
                        <span>AI-Powered Portfolio Creation</span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-5xl md:text-8xl font-heading font-bold leading-[0.9] tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-800 to-slate-500 dark:from-white dark:via-white dark:to-white/50">
                        Build your legacy <br /> in seconds.
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                        Craft a professional portfolio or resume that stands out.
                        Powered by smart layouts and premium design systems, tailored for developers and creatives.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" onClick={() => navigate('/selection')} icon={ArrowRight}>
                            Start Building Now
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => navigate('/templates')}>
                            View Templates
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32"
                >
                    {[
                        { icon: Layout, title: "Smart Layouts", desc: "Auto-adjusting grids that look perfect on any device." },
                        { icon: Palette, title: "Premium Themes", desc: "Switch between Cyberpunk, Minimal, and Corporate instantly." },
                        { icon: Share2, title: "Instant Export", desc: "Download as PDF or publish to the web with one click." }
                    ].map((feature, i) => (
                        <div key={i} className="glass-card p-8 rounded-3xl group cursor-default bg-white/50 dark:bg-white/5 border-gray-200 dark:border-white/10">
                            <div className="w-12 h-12 rounded-2xl bg-white/50 dark:bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-200 dark:border-white/10 text-indigo-600 dark:text-indigo-400">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                            <p className="text-slate-600 dark:text-gray-400 leading-relaxed font-light">{feature.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Footer */}
            <footer className="relative z-10 border-t border-gray-200 dark:border-white/5 py-8 text-center text-sm text-slate-500 dark:text-gray-500 font-mono">
                <p>© {new Date().getFullYear()} FolioBuilder. Crafted for Builders.</p>
            </footer>
        </div>
    );
}
