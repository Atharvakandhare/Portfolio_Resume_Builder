import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { ChevronDown, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';
import { useEffect } from 'react';

export default function OnePageTheme() {
    const { userData } = usePortfolio();

    // Scroll snapping logic usually requires setting height: 100vh and overflow-y: scroll on a container
    // But since this is rendered inside a parent, we might just use normal stacking with min-h-screen

    const Section = ({ children, className, id }) => (
        <section id={id} className={clsx("min-h-screen flex flex-col justify-center px-6 md:px-20 py-20 snap-start border-b border-gray-100 last:border-0", className)}>
            <div className="max-w-5xl mx-auto w-full">
                {children}
            </div>
        </section>
    );

    return (
        <div className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-white text-gray-900 font-sans">

            {/* Navigation Dots */}
            <div className="fixed right-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-50">
                {['home', 'about', 'experience', 'projects', 'contact'].map((id) => (
                    <a key={id} href={`#${id}`} className="w-3 h-3 rounded-full bg-gray-300 hover:bg-black transition-colors" title={id}></a>
                ))}
            </div>

            {/* Hero Section */}
            <Section id="home" className="items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center"
                >
                    {userData.profileImage && (
                        <div className="mb-8 w-48 h-48 rounded-full overflow-hidden shadow-2xl border-4 border-white">
                            <img src={userData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500">
                        {userData.fullName}
                    </h1>
                    <p className="text-2xl text-gray-500 font-light max-w-2xl">
                        {userData.about || "Creative Developer & Designer"}
                    </p>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="mt-20 opacity-50"
                    >
                        <ChevronDown className="w-10 h-10" />
                    </motion.div>
                </motion.div>
            </Section>

            {/* Experience Section */}
            <Section id="experience" className="bg-gray-50">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-16 relative inline-block">
                        Experience
                        <span className="absolute -bottom-2 left-0 w-1/3 h-2 bg-blue-600"></span>
                    </h2>

                    <div className="border-l-2 border-gray-200 ml-4 space-y-12">
                        {userData.experience.map((exp, i) => (
                            <div key={exp.id} className="relative pl-12">
                                <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-white border-4 border-blue-600"></div>
                                <h3 className="text-3xl font-bold mb-2">{exp.role}</h3>
                                <div className="text-xl text-blue-600 mb-4 font-medium">{exp.company} • {exp.duration}</div>
                                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </Section>

            {/* Projects Section */}
            <Section id="projects">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-16 text-right relative">
                        Selected Works
                        <span className="absolute -bottom-2 right-0 w-1/3 h-2 bg-purple-600"></span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {userData.projects.map((proj) => (
                            <div key={proj.id} className="group relative bg-gray-900 rounded-2xl p-8 text-white overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                                <div className="absolute top-0 right-0 p-32 bg-purple-600 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold mb-4">{proj.title}</h3>
                                    <p className="text-gray-300 mb-8 h-20 overflow-hidden">{proj.description}</p>
                                    <div className="flex justify-between items-end">
                                        <div className="text-sm text-gray-500 font-mono">{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}</div>
                                        {proj.link && (
                                            <a href={proj.link} target="_blank" className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors">
                                                <ArrowUpRight className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </Section>

            {/* Skills & Education split */}
            <Section id="about" className="bg-gray-900 text-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Skills</h2>
                        <div className="flex flex-wrap gap-4">
                            {userData.skills.map(skill => (
                                <span key={skill} className="px-6 py-3 border border-gray-700 rounded-full text-lg hover:border-white transition-colors cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-500">Education</h2>
                        <div className="space-y-8">
                            {userData.education.map(edu => (
                                <div key={edu.id}>
                                    <h3 className="text-2xl font-bold">{edu.institution}</h3>
                                    <p className="text-xl text-gray-400">{edu.degree}</p>
                                    <p className="text-gray-500 mt-2">{edu.startDate} - {edu.endDate || 'Present'}</p>
                                    {edu.score && <p className="text-blue-400 font-bold mt-1">Score: {edu.score}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            {/* Contact Footer */}
            <Section id="contact" className="bg-black text-white text-center">
                <h2 className="text-5xl md:text-7xl font-bold mb-8">Let's Talk.</h2>
                <p className="text-2xl text-gray-500 mb-12">Have a project in mind?</p>

                <div className="flex justify-center gap-8 mb-20">
                    <a href={`mailto:${userData.email}`} className="flex flex-col items-center gap-2 group">
                        <div className="p-6 border border-gray-800 rounded-full group-hover:bg-white group-hover:text-black transition-all">
                            <Mail className="w-8 h-8" />
                        </div>
                        <span className="text-sm uppercase tracking-widest text-gray-500 group-hover:text-white">Email</span>
                    </a>
                    {userData.links.linkedin && (
                        <a href={userData.links.linkedin} className="flex flex-col items-center gap-2 group">
                            <div className="p-6 border border-gray-800 rounded-full group-hover:bg-[#0077b5] group-hover:text-white group-hover:border-[#0077b5] transition-all">
                                <Linkedin className="w-8 h-8" />
                            </div>
                            <span className="text-sm uppercase tracking-widest text-gray-500 group-hover:text-white">LinkedIn</span>
                        </a>
                    )}
                    {userData.links.github && (
                        <a href={userData.links.github} className="flex flex-col items-center gap-2 group">
                            <div className="p-6 border border-gray-800 rounded-full group-hover:bg-white group-hover:text-black transition-all">
                                <Github className="w-8 h-8" />
                            </div>
                            <span className="text-sm uppercase tracking-widest text-gray-500 group-hover:text-white">GitHub</span>
                        </a>
                    )}
                </div>

                <p className="text-gray-800 text-sm">© {new Date().getFullYear()} {userData.fullName}. All rights reserved.</p>
            </Section>

        </div>
    );
}
