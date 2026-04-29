import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Github, Linkedin, Mail, ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

export default function ModernTheme() {
    const { userData } = usePortfolio();

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800&display=swap');
                .font-sans { font-family: 'Inter Tight', sans-serif; }
            `}</style>

            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl tracking-tight">{userData.fullName}</div>
                    <a href={`mailto:${userData.email}`} className="text-sm font-semibold bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-700 transition-colors">
                        Get in Touch
                    </a>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-24 pb-32 overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 inset-x-0 h-full bg-white">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-100 to-teal-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/4"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-8 border border-indigo-100">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            Available for new projects
                        </div>
                        <h1 className="text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                            Building the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">future web.</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                            {userData.about}
                        </p>
                        <div className="flex gap-4">
                            {userData.links.github && (
                                <a href={userData.links.github} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-lg font-semibold hover:border-slate-300 transition-colors shadow-sm text-slate-700">
                                    <Github className="w-5 h-5" /> GitHub
                                </a>
                            )}
                            {userData.links.linkedin && (
                                <a href={userData.links.linkedin} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-[#0077b5] border border-transparent rounded-lg font-semibold text-white hover:bg-[#006399] transition-colors shadow-sm">
                                    <Linkedin className="w-5 h-5" /> LinkedIn
                                </a>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Side Visual (Abstract Card Stack) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        {userData.profileImage ? (
                            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white mx-auto w-96">
                                <img src={userData.profileImage} alt="Profile" className="w-full h-auto" />
                            </div>
                        ) : null}
                        {/* Decorative cards behind */}
                        <div className="absolute top-10 right-10 w-96 h-96 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl rotate-12 -z-10 opacity-10"></div>
                        <div className="absolute top-5 left-10 w-96 h-96 bg-indigo-600 rounded-2xl -rotate-6 -z-20 opacity-10"></div>
                    </motion.div>
                </div>
            </header>

            {/* Skills / Tech Stack Marquee-ish */}
            <div className="bg-white border-y border-slate-200 py-12">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-8">Powering experiences with</p>
                    <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        {userData.skills.map((skill, i) => (
                            <span key={i} className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-indigo-500" /> {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Projects Grid Feature Section */}
            {userData.projects.length > 0 && (
                <section className="py-32 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="mb-20 max-w-2xl">
                            <h2 className="text-4xl font-bold mb-6 text-slate-900">Selected work</h2>
                            <p className="text-lg text-slate-600">
                                A collection of projects that challenge the status quo and deliver real value.
                            </p>
                        </div>

                        <div className="space-y-32">
                            {userData.projects.map((proj, i) => (
                                <motion.div
                                    key={proj.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    className={clsx("flex flex-col gap-12 items-center", i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse")}
                                >
                                    {/* Text Content */}
                                    <div className="flex-1 space-y-6">
                                        <div className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wide">
                                            Feature Project
                                        </div>
                                        <h3 className="text-4xl font-bold text-slate-900">{proj.title}</h3>
                                        <p className="text-lg text-slate-600 leading-relaxed">
                                            {proj.description}
                                        </p>

                                        <div className="flex flex-wrap gap-3 pt-4">
                                            {(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(',')).map((tech, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-white border border-slate-200 rounded-md text-sm font-medium text-slate-600">
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>

                                        {proj.link && (
                                            <div className="pt-6">
                                                <a href={proj.link} target="_blank" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors group">
                                                    View Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </a>
                                            </div>
                                        )}
                                    </div>

                                    {/* Image / Card */}
                                    <div className="flex-1 w-full">
                                        <div className="relative rounded-2xl bg-white shadow-2xl border border-slate-100 overflow-hidden aspect-[4/3] group">
                                            {proj.image ? (
                                                <img src={proj.image} alt={proj.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                            ) : (
                                                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                                                    <span className="text-slate-400 font-bold text-xl">No Preview Available</span>
                                                </div>
                                            )}
                                            {/* Overlay */}
                                            <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl"></div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Experience Cards */}
            {userData.experience.length > 0 && (
                <section className="py-32 bg-white">
                    <div className="max-w-4xl mx-auto px-6">
                        <h2 className="text-3xl font-bold mb-16 text-center">Professional Experience</h2>
                        <div className="relative border-l border-slate-200 space-y-12 ml-6">
                            {userData.experience.map((exp, i) => (
                                <div key={i} className="pl-12 relative">
                                    <span className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-indigo-600 ring-4 ring-white"></span>
                                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors">
                                        <div className="flex flex-col sm:flex-row justify-between mb-4">
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900">{exp.role}</h4>
                                                <p className="text-indigo-600 font-medium">{exp.company}</p>
                                            </div>
                                            <span className="text-sm text-slate-500 mt-1 sm:mt-0 font-medium bg-white px-3 py-1 rounded-full border border-slate-200 h-fit">
                                                {exp.startDate} - {exp.endDate || 'Present'}
                                            </span>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Footer */}
            <footer className="bg-slate-900 text-white py-24">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to collaborate?</h2>
                    <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                    <a href={`mailto:${userData.email}`} className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-indigo-50 transition-colors">
                        <Mail className="w-5 h-5" /> Say Hello
                    </a>

                    <div className="mt-20 pt-8 border-t border-slate-800 text-slate-500 text-sm">
                        © {new Date().getFullYear()} {userData.fullName}. All rights reserved.
                    </div>
                </div>
            </footer>

        </div>
    );
}
