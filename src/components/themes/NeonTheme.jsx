import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Github, Linkedin, Mail, ExternalLink, Terminal, Cpu, Database, Network } from 'lucide-react';
import clsx from 'clsx';

export default function NeonTheme() {
    const { userData } = usePortfolio();
    const [glitchActive, setGlitchActive] = useState(false);

    // Trigger random glitch effects
    useEffect(() => {
        const interval = setInterval(() => {
            setGlitchActive(true);
            setTimeout(() => setGlitchActive(false), 200);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-mono selection:bg-[#00ff41] selection:text-black overflow-x-hidden relative">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100;400;700;800&family=Orbitron:wght@400;700;900&display=swap');
                .font-cyber { font-family: 'Orbitron', std-serif; }
                .font-code { font-family: 'JetBrains Mono', monospace; }
                
                @keyframes scanline {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(100%); }
                }
                .scanline::before {
                    content: " ";
                    display: block;
                    position: absolute;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    right: 0;
                    background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
                    z-index: 2;
                    background-size: 100% 2px, 3px 100%;
                    pointer-events: none;
                }
                .scanline::after {
                    content: " ";
                    display: block;
                    position: absolute;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    right: 0;
                    background: rgba(18, 16, 16, 0.1);
                    opacity: 0;
                    z-index: 2;
                    pointer-events: none;
                    animation: flicker 0.15s infinite;
                }
            `}</style>

            {/* CRT Overlay Effects */}
            <div className="fixed inset-0 pointer-events-none z-50 scanline mix-blend-overlay opacity-50"></div>
            <div className="fixed inset-0 pointer-events-none z-40 bg-[radial-gradient(circle_at_center,transparent_0%,#000_90%)]"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 font-code">

                {/* HUD Header */}
                <header className="flex justify-between items-center border-b border-[#333] pb-4 mb-20">
                    <div className="flex items-center gap-2 text-[#00ff41] text-xs">
                        <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></div>
                        <span>SYSTEM.ONLINE</span>
                    </div>
                    <div className="text-xs text-[#555]">
                        ID: {Math.floor(Math.random() * 999999)} // V.2.0.77
                    </div>
                </header>

                {/* Hero Section */}
                <section className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-[#00ff41] text-sm tracking-[0.3em] uppercase"
                        >
                            Hello_World
                        </motion.h2>

                        <h1 className={clsx("text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-tight font-cyber text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500", glitchActive ? "translate-x-1" : "")}>
                            {userData.fullName}
                        </h1>

                        <p className="text-xl text-[#00ff41]/80 border-l-2 border-[#00ff41] pl-6 py-2 max-w-md shadow-[0_0_20px_rgba(0,255,65,0.1)]">
                            {userData.about}
                        </p>

                        <div className="flex gap-6 pt-8">
                            {userData.links.github && (
                                <a href={userData.links.github} className="p-3 border border-[#333] hover:border-[#00ff41] hover:bg-[#00ff41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.4)] transition-all group">
                                    <Github className="w-6 h-6 text-white group-hover:text-[#00ff41]" />
                                </a>
                            )}
                            {userData.links.linkedin && (
                                <a href={userData.links.linkedin} className="p-3 border border-[#333] hover:border-[#00ff41] hover:bg-[#00ff41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.4)] transition-all group">
                                    <Linkedin className="w-6 h-6 text-white group-hover:text-[#00ff41]" />
                                </a>
                            )}
                            <a href={`mailto:${userData.email}`} className="px-8 py-3 bg-[#00ff41] text-black font-bold uppercase tracking-wider hover:bg-[#ccffcc] transition-colors flex items-center gap-2">
                                Contact <Network className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Decorative HUD Elements (Right Side) */}
                    <div className="hidden lg:block relative h-[400px] border border-[#333] bg-[#0a0a0a] p-8 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00ff41] to-transparent animate-[scan_2s_linear_infinite]"></div>
                        <div className="grid grid-cols-2 gap-4 h-full content-center">
                            {userData.skills.slice(0, 6).map((skill, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.2 }}
                                    className="border border-[#222] p-4 text-center hover:border-[#00ff41] hover:text-[#00ff41] cursor-crosshair transition-all"
                                >
                                    <div className="text-xs text-[#555] mb-2 uppercase">Module_{i}</div>
                                    <div className="font-bold">{skill}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Projects Stream */}
                {userData.projects.length > 0 && (
                    <section className="mb-32">
                        <div className="flex items-center gap-4 mb-12">
                            <Cpu className="text-[#00ff41]" />
                            <h3 className="text-2xl font-cyber uppercase tracking-wider text-white">Project_Log</h3>
                            <div className="h-px bg-[#222] flex-1"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {userData.projects.map((proj, i) => (
                                <motion.div
                                    key={proj.id}
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    className="bg-[#0a0a0a] border border-[#222] group overflow-hidden relative"
                                >
                                    <div className="absolute inset-0 bg-[#00ff41]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                    <div className="p-6 relative z-10">
                                        <div className="flex justify-between items-start mb-4">
                                            <Database className="w-8 h-8 text-[#333] group-hover:text-[#00ff41] transition-colors" />
                                            {proj.link && <a href={proj.link} target="_blank" className="text-[#555] hover:text-white"><ExternalLink className="w-5 h-5" /></a>}
                                        </div>
                                        <h4 className="text-xl font-bold text-white mb-2 font-cyber group-hover:text-[#00ff41] transition-colors">{proj.title}</h4>
                                        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                                            {proj.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(',')).map((tech, idx) => (
                                                <span key={idx} className="text-[10px] uppercase px-2 py-1 border border-[#333] text-[#777] group-hover:border-[#00ff41]/30 group-hover:text-[#00ff41] transition-all">
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Progress Bar Decoration */}
                                    <div className="h-1 bg-[#111] w-full">
                                        <div className="h-full bg-[#00ff41] w-[60%] group-hover:w-[100%] transition-all duration-500"></div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience Terminal */}
                {userData.experience.length > 0 && (
                    <section className="mb-32 max-w-4xl mx-auto">
                        <div className="flex items-center gap-4 mb-12">
                            <Terminal className="text-[#00ff41]" />
                            <h3 className="text-2xl font-cyber uppercase tracking-wider text-white">Experience.exe</h3>
                            <div className="h-px bg-[#222] flex-1"></div>
                        </div>

                        <div className="border-l border-[#222] pl-8 space-y-12">
                            {userData.experience.map((exp, i) => (
                                <div key={i} className="relative">
                                    <div className="absolute -left-[37px] top-1 w-4 h-4 bg-[#000] border-2 border-[#00ff41] rounded-none"></div>
                                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-2">
                                        <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                        <span className="text-[#00ff41] font-bold">@{exp.company}</span>
                                        <span className="text-xs text-[#555] border border-[#333] px-2 py-1">{exp.duration}</span>
                                    </div>
                                    <p className="text-gray-400 font-light max-w-2xl">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
}
