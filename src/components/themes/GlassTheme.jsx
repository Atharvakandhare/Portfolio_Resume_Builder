import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Github, Linkedin, Mail, ExternalLink, Instagram, Twitter, Layers, Box } from 'lucide-react';
import clsx from 'clsx';

export default function GlassTheme() {
    const { userData } = usePortfolio();
    const containerRef = useRef(null);

    // Parallax background logic
    const { scrollYProgress } = useScroll({ target: containerRef });
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);

    // Glass Card Component
    const GlassCard = ({ children, className, delay = 0 }) => (
        <motion.div
            initial={{ opacity: 0, y: 20, rotateX: 5 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay, type: "spring", stiffness: 100 }}
            whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
            className={clsx(
                "relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] rounded-3xl overflow-hidden",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
            <div className="relative z-10">{children}</div>
        </motion.div>
    );

    return (
        <div ref={containerRef} style={{ backgroundColor: '#0f1016' }} className="min-h-screen text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-hidden perspective-1000">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;800&display=swap');
                .font-sans { font-family: 'Outfit', sans-serif; }
            `}</style>

            {/* Animated Mesh Gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <motion.div style={{ y: y1, x: -100 }} className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></motion.div>
                <motion.div style={{ y: y2, x: 100 }} className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-2000"></motion.div>
                <motion.div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-pink-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob animation-delay-4000"></motion.div>
            </div>

            <div className="relative z-10 container mx-auto px-6 py-24 max-w-6xl">

                {/* Navbar / Contact Links */}
                <nav className="flex justify-between items-center mb-24">
                    <div className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
                        {userData.fullName.split(' ')[0]}
                    </div>
                    <div className="flex gap-4">
                        {[
                            { icon: Github, link: userData.links.github },
                            { icon: Linkedin, link: userData.links.linkedin },
                            { icon: Mail, link: `mailto:${userData.email}` }
                        ].map((item, i) => (
                            item.link && (
                                <a key={i} href={item.link} target="_blank" className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all hover:scale-110">
                                    <item.icon className="w-5 h-5 text-white/80" />
                                </a>
                            )
                        ))}
                    </div>
                </nav>

                {/* Hero Section */}
                <header className="mb-32 text-center relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="inline-block relative"
                    >
                        {userData.profileImage && (
                            <div className="mb-12 relative inline-block group">
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
                                <img
                                    src={userData.profileImage}
                                    alt="Profile"
                                    className="relative w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-2 border-white/20 shadow-2xl"
                                />
                            </div>
                        )}
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-tight"
                    >
                        <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/30">
                            {userData.fullName}
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        {userData.about}
                    </motion.p>
                </header>

                {/* Stats / Skills Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
                    <GlassCard className="p-8 flex flex-col items-center justify-center text-center md:col-span-1">
                        <Box className="w-8 h-8 text-purple-400 mb-4" />
                        <span className="text-4xl font-bold mb-1">{userData.projects.length}+</span>
                        <span className="text-sm text-white/50 uppercase tracking-wider">Projects Shipped</span>
                    </GlassCard>
                    <GlassCard className="p-8 md:col-span-2 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-6">
                            <Layers className="w-6 h-6 text-pink-400" />
                            <h3 className="text-xl font-bold">Tech Stack</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {userData.skills.map((skill, i) => (
                                <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </GlassCard>
                </div>

                {/* Projects Grid */}
                {userData.projects.length > 0 && (
                    <section className="mb-32">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-3xl font-bold mb-12 flex items-center gap-4"
                        >
                            <span className="w-12 h-px bg-white/20"></span>
                            Selected Works
                        </motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {userData.projects.map((proj, i) => (
                                <GlassCard key={proj.id} delay={i * 0.1} className="group p-0">
                                    <div className="p-8 h-full flex flex-col">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
                                                <ExternalLink className="w-6 h-6 text-white" />
                                            </div>
                                            {proj.link && (
                                                <a href={proj.link} target="_blank" className="text-sm font-bold uppercase tracking-wider text-white/50 hover:text-white transition-colors">
                                                    Visit Site
                                                </a>
                                            )}
                                        </div>

                                        <h3 className="text-3xl font-bold mb-3 group-hover:text-purple-300 transition-colors">{proj.title}</h3>
                                        <p className="text-white/60 mb-8 leading-relaxed flex-1">
                                            {proj.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(',')).map((tech, idx) => (
                                                <span key={idx} className="text-xs font-bold text-white/40 uppercase tracking-wider">
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Hover Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                                </GlassCard>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience Timeline */}
                {userData.experience.length > 0 && (
                    <section>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-3xl font-bold mb-12 flex items-center gap-4"
                        >
                            <span className="w-12 h-px bg-white/20"></span>
                            Experience Log
                        </motion.h2>

                        <div className="space-y-6">
                            {userData.experience.map((exp, i) => (
                                <GlassCard key={i} delay={i * 0.1} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/15 transition-colors cursor-default">
                                    <div className="md:w-1/4">
                                        <div className="text-sm font-bold text-white/40 mb-1">{exp.startDate} — {exp.endDate || 'Present'}</div>
                                        <div className="font-bold text-lg text-white">{exp.company}</div>
                                    </div>
                                    <div className="md:w-3/4">
                                        <h4 className="text-xl font-bold text-purple-300 mb-2">{exp.role}</h4>
                                        <p className="text-white/60 leading-relaxed text-sm">
                                            {exp.description}
                                        </p>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </section>
                )}

                <footer className="mt-32 pt-8 border-t border-white/10 text-center text-white/30 text-sm">
                    <p>Designed with Prism Glass Engine • {new Date().getFullYear()}</p>
                </footer>

            </div>
        </div>
    );
}
