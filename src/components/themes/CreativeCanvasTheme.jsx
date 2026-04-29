import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CreativeCanvasTheme() {
    const { userData, currentColor } = usePortfolio();

    const {
        fullName,
        email,
        links,
        education,
        experience,
        skills,
        projects,
        about,
        profileImage
    } = userData;

    return (
        <div className="min-h-screen bg-[#f3f0e8] text-gray-900 font-sans selection:bg-black selection:text-[#f3f0e8]">
            <div className="max-w-7xl mx-auto px-6 py-20">

                {/* Header */}
                <header className="mb-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <motion.h1
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="text-8xl font-black tracking-tighter mb-8 leading-[0.8]"
                        >
                            HELLO.<br />I AM<br />{fullName.split(' ')[0].toUpperCase()}
                        </motion.h1>
                        <p className="text-xl max-w-md font-medium">{about}</p>
                    </div>
                    <div className="relative">
                        {profileImage && (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="aspect-square w-full max-w-md ml-auto bg-gray-300 overflow-hidden relative"
                            >
                                <img src={profileImage} alt={fullName} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                            </motion.div>
                        )}
                        {/* Decorative circle */}
                        <div className="absolute -z-10 top-1/2 -right-20 w-64 h-64 bg-yellow-400 rounded-full blur-3xl opacity-50 mix-blend-multiply filter"></div>
                    </div>
                </header>

                {/* Projects */}
                {projects?.length > 0 && (
                    <section className="mb-32">
                        <div className="flex items-end justify-between border-b-2 border-black pb-4 mb-12">
                            <h2 className="text-6xl font-bold tracking-tighter">WORKS</h2>
                            <span className="text-xl font-medium">({projects.length})</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                            {projects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ y: 50, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group cursor-pointer"
                                >
                                    <div className="aspect-[4/3] bg-gray-200 mb-6 overflow-hidden border border-black relative">
                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors z-10 flex items-center justify-center">
                                            {project.link && (
                                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-50 group-hover:scale-100">
                                                    <ArrowUpRight className="w-6 h-6" />
                                                </div>
                                            )}
                                        </div>
                                        {project.image ? (
                                            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-300 font-bold text-4xl">
                                                PROJECT
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex justify-between items-start border-t border-black pt-4">
                                        <div>
                                            <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {(Array.isArray(project.technologies) ? project.technologies : (project.technologies || '').split(',')).map((tech, i) => (
                                                    <span key={i} className="text-xs font-mono uppercase border border-black px-2 py-0.5 rounded-full">{tech.trim()}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-gray-600 line-clamp-2">{project.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience */}
                {experience?.length > 0 && (
                    <section className="mb-32">
                        <div className="flex items-end justify-between border-b-2 border-black pb-4 mb-4">
                            <h2 className="text-6xl font-bold tracking-tighter">EXPERIENCE</h2>
                        </div>
                        <div className="divide-y divide-black">
                            {experience.map((exp) => (
                                <div key={exp.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 py-8 hover:bg-black/5 transition-colors px-4">
                                    <div className="md:col-span-3 text-xl font-bold">{exp.startDate} - {exp.current ? 'Now' : exp.endDate}</div>
                                    <div className="md:col-span-4 text-2xl font-bold">{exp.company}</div>
                                    <div className="md:col-span-5">
                                        <div className="text-xl font-semibold mb-2">{exp.role}</div>
                                        <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Footer / Connect */}
                <footer className="bg-black text-[#f3f0e8] p-12 -mx-6 mb-0 rounded-t-3xl mt-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-5xl font-bold mb-8">LET'S CONNECT</h2>
                            <div className="space-y-4 text-lg">
                                {email && <a href={`mailto:${email}`} className="block hover:text-yellow-400 transition-colors">{email}</a>}
                                {links.linkedin && <a href={links.linkedin} className="block hover:text-yellow-400 transition-colors">LinkedIn</a>}
                                {links.github && <a href={links.github} className="block hover:text-yellow-400 transition-colors">GitHub</a>}
                            </div>
                        </div>
                        <div className="flex items-end justify-end">
                            <p className="opacity-50 text-sm">© {new Date().getFullYear()} {fullName}. All rights reserved.</p>
                        </div>
                    </div>
                </footer>

            </div>
        </div>
    );
}
