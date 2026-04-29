import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Github, Linkedin, Mail, ExternalLink, Globe, Layers, Award } from 'lucide-react';
import clsx from 'clsx';

export default function NeoTheme() {
    const { userData } = usePortfolio();

    // Soft UI Shadows
    const shadowFlat = "shadow-[9px_9px_16px_rgb(163,177,198),-9px_-9px_16px_rgba(255,255,255,0.5)]";
    const shadowInner = "shadow-[inset_6px_6px_10px_rgb(163,177,198),inset_-6px_-6px_10px_rgba(255,255,255,0.5)]";
    const shadowBtn = "shadow-[6px_6px_10px_rgb(163,177,198),-6px_-6px_10px_rgba(255,255,255,0.5)] active:shadow-[inset_4px_4px_8px_rgb(163,177,198),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]";

    return (
        <div style={{ backgroundColor: '#e0e5ec' }} className="min-h-screen text-[#4a5568] font-sans py-12 px-4 md:px-8 overflow-x-hidden selection:bg-[#4a5568] selection:text-[#e0e5ec]">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap');
                .font-sans { font-family: 'Nunito', sans-serif; }
            `}</style>

            <div className="max-w-5xl mx-auto space-y-12">

                {/* Profile Header */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className={clsx("rounded-[30px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10", shadowFlat)}
                >
                    <div className="relative shrink-0">
                        {userData.profileImage ? (
                            <div className={clsx("w-48 h-48 rounded-full p-2", shadowInner)}>
                                <img src={userData.profileImage} alt={userData.fullName} className="w-full h-full rounded-full object-cover border-4 border-[#e0e5ec]" />
                            </div>
                        ) : (
                            <div className={clsx("w-48 h-48 rounded-full flex items-center justify-center text-4xl font-bold bg-[#e0e5ec] text-[#a3b1c6]", shadowFlat)}>
                                {userData.fullName.charAt(0)}
                            </div>
                        )}
                    </div>

                    <div className="text-center md:text-left flex-1">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-[#2d3748] mb-4 tracking-tight">{userData.fullName}</h1>
                        <p className="text-lg font-semibold text-[#718096] mb-8 leading-relaxed">
                            {userData.about}
                        </p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-6">
                            {userData.links.github && (
                                <a href={userData.links.github} target="_blank" className={clsx("w-14 h-14 rounded-full flex items-center justify-center text-[#4a5568] transition-transform hover:scale-110", shadowBtn)}>
                                    <Github className="w-6 h-6" />
                                </a>
                            )}
                            {userData.links.linkedin && (
                                <a href={userData.links.linkedin} target="_blank" className={clsx("w-14 h-14 rounded-full flex items-center justify-center text-[#4a5568] transition-transform hover:scale-110", shadowBtn)}>
                                    <Linkedin className="w-6 h-6" />
                                </a>
                            )}
                            <a href={`mailto:${userData.email}`} className={clsx("w-14 h-14 rounded-full flex items-center justify-center text-[#4a5568] transition-transform hover:scale-110", shadowBtn)}>
                                <Mail className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Left Column (Skills & Ed) */}
                    <div className="space-y-10">
                        {/* Skills */}
                        <div className={clsx("rounded-[30px] p-8", shadowFlat)}>
                            <div className="flex items-center gap-3 mb-6 text-[#2d3748]">
                                <Layers className="w-6 h-6" />
                                <h2 className="text-2xl font-bold">Skills</h2>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                {userData.skills.map((skill, i) => (
                                    <span key={i} className={clsx("px-4 py-2 rounded-xl text-sm font-bold text-[#4a5568] bg-[#e0e5ec]", shadowBtn)}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Education */}
                        <div className={clsx("rounded-[30px] p-8", shadowFlat)}>
                            <div className="flex items-center gap-3 mb-6 text-[#2d3748]">
                                <Award className="w-6 h-6" />
                                <h2 className="text-2xl font-bold">Education</h2>
                            </div>
                            <div className="space-y-6">
                                {userData.education.map((edu, i) => (
                                    <div key={i} className={clsx("p-4 rounded-2xl", shadowInner)}>
                                        <h3 className="font-bold text-[#2d3748]">{edu.institution}</h3>
                                        <div className="text-sm font-semibold text-[#718096] mb-1">{edu.degree}</div>
                                        <div className="text-xs text-[#a0aec0] font-bold uppercase tracking-wider">{edu.startDate} - {edu.endDate || 'Present'}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Experience & Projects) */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* Experience */}
                        <div className={clsx("rounded-[30px] p-8 md:p-10", shadowFlat)}>
                            <h2 className="text-3xl font-bold text-[#2d3748] mb-8 border-b border-[#cbd5e0] pb-4">Professional History</h2>
                            <div className="space-y-8">
                                {userData.experience.map((exp, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-[#2d3748]">{exp.role}</h3>
                                            <span className="text-xs font-bold text-[#a0aec0] bg-[#e0e5ec] px-3 py-1 rounded-full shadow-[inset_3px_3px_6px_rgb(163,177,198),inset_-3px_-3px_6px_rgba(255,255,255,0.5)]">
                                                {exp.duration}
                                            </span>
                                        </div>
                                        <div className="text-indigo-500 font-bold mb-3">{exp.company}</div>
                                        <p className="text-[#718096] leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Projects */}
                        <div className={clsx("rounded-[30px] p-8 md:p-10", shadowFlat)}>
                            <h2 className="text-3xl font-bold text-[#2d3748] mb-8 border-b border-[#cbd5e0] pb-4">Featured Work</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {userData.projects.map((proj, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ y: -5 }}
                                        className={clsx("rounded-2xl p-6 flex flex-col h-full bg-[#e0e5ec]", shadowBtn)}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center text-indigo-500", shadowInner)}>
                                                <ExternalLink className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-[#2d3748] mb-2">{proj.title}</h3>
                                        <p className="text-sm text-[#718096] mb-6 flex-1">
                                            {proj.description.substring(0, 100)}...
                                        </p>
                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-xs font-bold text-[#a0aec0] uppercase">{(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(','))[0]}</span>
                                            {proj.link && <a href={proj.link} target="_blank" className="text-xs font-bold text-indigo-500 hover:underline">View Project &rarr;</a>}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                <footer className="text-center py-8 text-[#a0aec0] font-bold text-sm">
                    © {new Date().getFullYear()} {userData.fullName} • Crafted with Soft UI
                </footer>
            </div>
        </div>
    );
}
