import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Github, Linkedin, Mail, ExternalLink, MapPin, Download, Briefcase, GraduationCap } from 'lucide-react';

export default function SplitTheme() {
    const { userData } = usePortfolio();

    return (
        <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col lg:flex-row">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
                .font-sans { font-family: 'Plus Jakarta Sans', sans-serif; }
            `}</style>

            {/* Left Sidebar (Fixed) */}
            <header className="lg:w-[400px] xl:w-[480px] lg:fixed lg:h-screen bg-slate-900 text-white p-8 md:p-12 flex flex-col justify-between overflow-y-auto z-10">
                <div className="space-y-10">
                    <div>
                        {userData.profileImage && (
                            <img
                                src={userData.profileImage}
                                alt="Profile"
                                className="w-32 h-32 rounded-2xl object-cover mb-8 border-4 border-slate-800 shadow-2xl"
                            />
                        )}
                        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                            {userData.fullName}
                        </h1>
                        <p className="text-lg text-slate-400 font-medium leading-relaxed">
                            {userData.jobTitle || "Full Stack Developer"}
                        </p>
                        {userData.location && (
                            <div className="flex items-center gap-2 text-slate-500 mt-2 text-sm">
                                <MapPin className="w-4 h-4" /> {userData.location}
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div className="h-px bg-slate-800 w-full"></div>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            {userData.about}
                        </p>
                        <div className="h-px bg-slate-800 w-full"></div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <a href={`mailto:${userData.email}`} className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                            <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-indigo-600 transition-colors">
                                <Mail className="w-5 h-5" />
                            </div>
                            <span className="font-medium">{userData.email}</span>
                        </a>
                        {userData.links.linkedin && (
                            <a href={userData.links.linkedin} className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-[#0077b5] transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                </div>
                                <span className="font-medium">LinkedIn</span>
                            </a>
                        )}
                        {userData.links.github && (
                            <a href={userData.links.github} className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-black transition-colors">
                                    <Github className="w-5 h-5" />
                                </div>
                                <span className="font-medium">GitHub</span>
                            </a>
                        )}
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-600 font-medium uppercase tracking-wider">
                    © {new Date().getFullYear()} All Rights Reserved
                </div>
            </header>

            {/* Right Content (Scrollable) */}
            <main className="flex-1 lg:ml-[400px] xl:ml-[480px] bg-slate-50 min-h-screen">
                <div className="max-w-4xl mx-auto p-6 md:p-12 lg:p-20 space-y-24">

                    {/* Experience Section */}
                    {userData.experience?.length > 0 && (
                        <section>
                            <div className="flex items-center gap-3 mb-12">
                                <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg">
                                    <Briefcase className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">Experience</h2>
                            </div>

                            <div className="space-y-12 border-l-2 border-slate-200 ml-4 pl-8 md:pl-12 py-2">
                                {userData.experience.map((exp, i) => (
                                    <div key={i} className="relative group">
                                        <span className="absolute -left-[43px] md:-left-[59px] top-1 w-5 h-5 rounded-full border-4 border-white bg-slate-300 group-hover:bg-indigo-600 transition-colors shadow-sm"></span>
                                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                                            <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                                            <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm whitespace-nowrap">
                                                {exp.startDate} — {exp.endDate || 'Present'}
                                            </span>
                                        </div>
                                        <div className="text-indigo-600 font-semibold mb-4">{exp.company}</div>
                                        <p className="text-slate-600 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects Section */}
                    {userData.projects?.length > 0 && (
                        <section>
                            <div className="flex items-center gap-3 mb-12">
                                <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                                    <Github className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">Featured Projects</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {userData.projects.map((proj, i) => (
                                    <motion.a
                                        href={proj.link}
                                        target="_blank"
                                        key={i}
                                        whileHover={{ y: -5 }}
                                        className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group flex flex-col h-full"
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                                {proj.title}
                                            </h3>
                                            <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-indigo-600" />
                                        </div>
                                        <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed">
                                            {proj.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(',')).map((tech, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-semibold rounded-md uppercase tracking-wide">
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education & Skills */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                        {userData.education?.length > 0 && (
                            <section>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2 bg-orange-100 text-orange-700 rounded-lg">
                                        <GraduationCap className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-900">Education</h2>
                                </div>
                                <div className="space-y-6">
                                    {userData.education.map((edu, i) => (
                                        <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                                            <h4 className="font-bold text-slate-900">{edu.institution}</h4>
                                            <p className="text-sm text-slate-500 mb-2">{edu.degree}</p>
                                            <div className="flex justify-between items-center text-xs text-slate-400">
                                                <span>{edu.startDate} - {edu.endDate || 'Present'}</span>
                                                {edu.score && <span className="font-bold text-indigo-600">{edu.score}</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {userData.skills?.length > 0 && (
                            <section>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2 bg-pink-100 text-pink-700 rounded-lg">
                                        <Download className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-900">Skills</h2>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {userData.skills.map((skill, i) => (
                                        <span key={i} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium text-sm shadow-sm hover:border-indigo-200 hover:text-indigo-600 transition-colors cursor-default">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                </div>
            </main>
        </div>
    );
}
