import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Mail, ArrowUpRight, Github, Linkedin, Smartphone } from 'lucide-react';

export default function PaperTheme() {
    const { userData } = usePortfolio();

    return (
        <div
            className="min-h-screen text-[#2b2b2b] font-serif selection:bg-[#d4cdc5] selection:text-black overflow-x-hidden"
            style={{ backgroundColor: '#fdfbf7' }}
        >
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:wght@300;400;500&display=swap');
                .font-serif { font-family: 'Cormorant Garamond', serif; }
                .font-sans { font-family: 'Montserrat', sans-serif; }
            `}</style>

            {/* Grain Texture Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-40 z-50 mix-blend-multiply" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
            }}></div>

            <div className="max-w-4xl mx-auto px-8 py-20 md:py-32 relative z-10">

                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-24 text-center"
                >
                    <p className="font-sans text-xs tracking-[0.3em] uppercase text-gray-500 mb-6">Portfolio / Vol. 1</p>
                    <h1 className="text-6xl md:text-8xl italic font-light mb-8 leading-tight">
                        {userData.fullName}
                    </h1>
                    <div className="w-16 h-[1px] bg-black mx-auto mb-8"></div>
                    <p className="text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto font-light text-gray-700">
                        {userData.about}
                    </p>

                    <div className="flex justify-center gap-8 mt-12 font-sans text-xs tracking-widest uppercase">
                        {userData.links.github && <a href={userData.links.github} target="_blank" className="hover:line-through decoration-1">GitHub</a>}
                        {userData.links.linkedin && <a href={userData.links.linkedin} target="_blank" className="hover:line-through decoration-1">LinkedIn</a>}
                        <a href={`mailto:${userData.email}`} className="hover:line-through decoration-1">Email</a>
                    </div>
                </motion.header>

                {/* Projects */}
                {userData.projects.length > 0 && (
                    <section className="mb-32">
                        <div className="flex items-baseline justify-between mb-16 border-b border-gray-200 pb-4">
                            <h2 className="text-3xl italic">Selected Work</h2>
                            <span className="font-sans text-xs tracking-widest text-gray-400">01</span>
                        </div>

                        <div className="space-y-24">
                            {userData.projects.map((proj, i) => (
                                <motion.div
                                    key={proj.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                    className="group"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                                        <div className="md:col-span-5 order-2 md:order-1">
                                            <h3 className="text-4xl mb-4 group-hover:italic transition-all duration-300">{proj.title}</h3>
                                            <div className="font-sans text-xs tracking-widest text-gray-400 mb-6 uppercase">
                                                {Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}
                                            </div>
                                            <p className="text-lg leading-loose text-gray-600 mb-6 font-light">
                                                {proj.description}
                                            </p>
                                            {proj.link && (
                                                <a href={proj.link} target="_blank" className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase hover:bg-black hover:text-white px-4 py-2 transition-colors border border-black">
                                                    View Project <ArrowUpRight className="w-3 h-3" />
                                                </a>
                                            )}
                                        </div>
                                        <div className="md:col-span-7 order-1 md:order-2">
                                            <div className="aspect-[4/3] bg-[#f0ede6] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-in-out">
                                                {proj.image ? (
                                                    <img src={proj.image} alt={proj.title} className="w-full h-full object-cover mix-blend-multiply" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-300 italic text-2xl">
                                                        Image Placeholder
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience */}
                {userData.experience.length > 0 && (
                    <section className="mb-32">
                        <div className="flex items-baseline justify-between mb-16 border-b border-gray-200 pb-4">
                            <h2 className="text-3xl italic">Experience</h2>
                            <span className="font-sans text-xs tracking-widest text-gray-400">02</span>
                        </div>

                        <div className="divide-y divide-gray-200">
                            {userData.experience.map((exp, i) => (
                                <div key={i} className="py-12 first:pt-0">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                        <div className="font-sans text-xs tracking-widest text-gray-500 uppercase mt-2">
                                            {exp.startDate} — {exp.endDate || 'Present'}
                                        </div>
                                        <div className="md:col-span-3">
                                            <h3 className="text-2xl mb-1">{exp.role}</h3>
                                            <div className="text-lg italic text-gray-500 mb-4">{exp.company}</div>
                                            <p className="text-gray-600 leading-relaxed font-light">
                                                {exp.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills & Contact */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div>
                        <div className="flex items-baseline justify-between mb-8 border-b border-gray-200 pb-4">
                            <h2 className="text-2xl italic">Expertise</h2>
                            <span className="font-sans text-xs tracking-widest text-gray-400">03</span>
                        </div>
                        <ul className="grid grid-cols-2 gap-y-4">
                            {userData.skills.map(skill => (
                                <li key={skill} className="flex items-center gap-3 text-lg text-gray-700">
                                    <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <div className="flex items-baseline justify-between mb-8 border-b border-gray-200 pb-4">
                            <h2 className="text-2xl italic">Contact</h2>
                            <span className="font-sans text-xs tracking-widest text-gray-400">04</span>
                        </div>
                        <div className="space-y-4 text-lg">
                            <a href={`mailto:${userData.email}`} className="block hover:italic transition-all">
                                {userData.email}
                            </a>
                            {userData.phone && (
                                <div className="block text-gray-600">
                                    {userData.phone}
                                </div>
                            )}
                            <div className="pt-8">
                                <p className="text-sm text-gray-500 italic max-w-xs">
                                    "Simplicity is the ultimate sophistication." <br />— Leonardo da Vinci
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <footer className="mt-32 text-center font-sans text-xs tracking-widest text-gray-400 uppercase">
                    © {new Date().getFullYear()} {userData.fullName}
                </footer>

            </div>
        </div>
    );
}
