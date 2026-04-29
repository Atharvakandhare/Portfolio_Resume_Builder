import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

export default function SimpleTheme() {
    const { userData } = usePortfolio();

    // Staggered animation configuration
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <div className="min-h-screen bg-[#fafafa] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white pb-32">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
                .font-serif { font-family: 'Playfair Display', serif; }
                .font-sans { font-family: 'Inter', sans-serif; }
            `}</style>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-3xl mx-auto px-6 pt-24 md:pt-32"
            >
                {/* Header Profile */}
                <header className="mb-24 md:mb-32">
                    <motion.div variants={item} className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8 mb-8">
                        <div>
                            <h1 className="text-4xl md:text-6xl font-serif font-medium tracking-tight mb-2">
                                {userData.fullName}
                            </h1>
                            <p className="text-lg md:text-xl text-neutral-500 font-light flex items-center gap-2">
                                {userData.jobTitle || "Creative Developer"} @ {userData.location || "Earth"}
                            </p>
                        </div>
                        {userData.profileImage && (
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.4 }}
                                src={userData.profileImage}
                                alt="Profile"
                                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500 shadow-xl shadow-neutral-200"
                            />
                        )}
                    </motion.div>

                    <motion.div variants={item} className="h-px bg-neutral-200 w-full mb-8"></motion.div>

                    <motion.p variants={item} className="text-xl md:text-2xl leading-relaxed font-serif text-neutral-700 max-w-2xl">
                        {userData.about}
                    </motion.p>

                    <motion.div variants={item} className="flex gap-6 mt-8">
                        {userData.links.github && (
                            <a href={userData.links.github} className="group flex items-center gap-1 text-sm font-medium uppercase tracking-widest hover:text-neutral-600 transition-colors">
                                Cannot_BE_NULL <Github className="w-4 h-4" />
                            </a>
                        )}
                        {userData.links.linkedin && (
                            <a href={userData.links.linkedin} className="group flex items-center gap-1 text-sm font-medium uppercase tracking-widest hover:text-neutral-600 transition-colors">
                                LinkedIn <Linkedin className="w-4 h-4" />
                            </a>
                        )}
                        <a href={`mailto:${userData.email}`} className="group flex items-center gap-1 text-sm font-medium uppercase tracking-widest hover:text-neutral-600 transition-colors">
                            Email <Mail className="w-4 h-4" />
                        </a>
                    </motion.div>
                </header>

                {/* Selected Work */}
                {userData.projects?.length > 0 && (
                    <motion.section variants={item} className="mb-24">
                        <div className="flex items-baseline justify-between mb-12">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Selected Work</h2>
                            <span className="text-xs text-neutral-300 font-mono">01 — PROJECTS</span>
                        </div>

                        <div className="grid grid-cols-1 gap-16">
                            {userData.projects.map((proj) => (
                                <motion.div
                                    key={proj.id}
                                    whileHover={{ y: -5 }}
                                    className="group"
                                >
                                    <a href={proj.link} target="_blank" rel="noopener noreferrer" className="block">
                                        {proj.image && (
                                            <div className="overflow-hidden rounded-sm mb-6 bg-neutral-100">
                                                <img src={proj.image} alt={proj.title} className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
                                            </div>
                                        )}
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h3 className="text-2xl font-serif font-medium group-hover:underline underline-offset-4 decoration-1 decoration-neutral-300">
                                                {proj.title}
                                            </h3>
                                            <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                        </div>
                                        <p className="text-neutral-500 leading-relaxed mb-4 max-w-xl">
                                            {proj.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(',')).map((tech, i) => (
                                                <span key={i} className="text-xs font-mono text-neutral-400 border border-neutral-100 px-2 py-1 rounded-full">
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Experience */}
                {userData.experience?.length > 0 && (
                    <motion.section variants={item} className="mb-24">
                        <div className="flex items-baseline justify-between mb-12">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Experience</h2>
                            <span className="text-xs text-neutral-300 font-mono">02 — HISTORY</span>
                        </div>

                        <div className="space-y-12">
                            {userData.experience.map((exp, i) => (
                                <div key={i} className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 group">
                                    <div className="text-sm text-neutral-400 font-mono pt-1">
                                        {exp.startDate} — {exp.endDate || 'Present'}
                                    </div>
                                    <div className="md:col-span-3">
                                        <h3 className="text-xl font-medium mb-1">{exp.role}</h3>
                                        <div className="text-neutral-500 mb-4">{exp.company}</div>
                                        <p className="text-neutral-600 leading-relaxed text-sm">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Education */}
                {userData.education?.length > 0 && (
                    <motion.section variants={item} className="mb-24">
                        <div className="flex items-baseline justify-between mb-12">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Education</h2>
                            <span className="text-xs text-neutral-300 font-mono">03 — ACADEMIC</span>
                        </div>

                        <div className="space-y-8">
                            {userData.education.map((edu, i) => (
                                <div key={i} className="flex flex-col md:flex-row justify-between md:items-end border-b border-neutral-100 pb-4">
                                    <div>
                                        <h3 className="text-lg font-medium">{edu.institution}</h3>
                                        <p className="text-neutral-500">{edu.degree}</p>
                                    </div>
                                    <div className="text-right mt-2 md:mt-0">
                                        <p className="text-sm text-neutral-400 font-mono">{edu.startDate} - {edu.endDate || 'Present'}</p>
                                        {edu.score && <p className="text-xs text-neutral-300">Grade: {edu.score}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Footer */}
                <motion.footer variants={item} className="pt-12 border-t border-neutral-100 flex justify-between items-center">
                    <p className="text-xs text-neutral-300 font-mono">
                        © {new Date().getFullYear()} {userData.fullName}
                    </p>
                    <a href="#" className="text-xs uppercase tracking-widest font-bold hover:text-neutral-600 transition-colors">
                        Back to Top
                    </a>
                </motion.footer>

            </motion.div>
        </div>
    );
}
