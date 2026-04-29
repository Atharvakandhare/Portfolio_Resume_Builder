import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';

export default function StudioTheme() {
    const { userData, isStatic } = usePortfolio();

    const Marquee = ({ text, direction = 'left' }) => {
        if (isStatic) {
            return (
                <div className="overflow-hidden whitespace-nowrap py-4 border-t border-b border-black md:border-white/20">
                    <div className="inline-block text-6xl md:text-8xl font-black uppercase tracking-tighter opacity-80">
                        {text} — {text} — {text} — {text} —
                    </div>
                </div>
            );
        }

        return (
            <div className="overflow-hidden whitespace-nowrap py-4 border-t border-b border-black md:border-white/20">
                <motion.div
                    animate={{ x: direction === 'left' ? ["0%", "-50%"] : ["-50%", "0%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
                    className="inline-block text-6xl md:text-8xl font-black uppercase tracking-tighter opacity-80"
                >
                    {text} — {text} — {text} — {text} —
                </motion.div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-[#0f0f0f] text-[#e0e0e0] font-sans selection:bg-[#ff4d00] selection:text-black overflow-hidden relative">

            {/* Background Noise/Grain could go here */}

            {/* Nav */}
            <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 text-xs uppercase tracking-widest mix-blend-difference">
                <div className="font-bold">{userData.fullName}</div>
                <div className="flex gap-6">
                    <a href="#projects" className="hover:line-through">Work</a>
                    <a href="#about" className="hover:line-through">Info</a>
                    <a href={`mailto:${userData.email}`} className="hover:line-through">Contact</a>
                </div>
            </nav>

            {/* Hero */}
            <header className="h-screen flex flex-col justify-center relative z-10 p-6 md:p-20">
                {isStatic ? (
                    <div>
                        <h1 className="text-[12vw] leading-[0.85] font-black uppercase tracking-tighter mb-4 text-[#ff4d00]">
                            {userData.fullName.split(' ')[0]}<br />
                            <span className="text-white">{userData.fullName.split(' ').slice(1).join(' ')}</span>
                        </h1>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [.22, 1, .36, 1] }}
                    >
                        <h1 className="text-[12vw] leading-[0.85] font-black uppercase tracking-tighter mb-4 text-[#ff4d00]">
                            {userData.fullName.split(' ')[0]}<br />
                            <span className="text-white">{userData.fullName.split(' ').slice(1).join(' ')}</span>
                        </h1>
                    </motion.div>
                )}

                <div className="md:absolute right-20 bottom-20 max-w-sm text-sm md:text-base text-gray-400 font-mono mt-8 md:mt-0">
                    <p className="mb-4">/// DISCIPLINE_</p>
                    <p>{userData.about}</p>
                </div>
            </header>

            <Marquee text="CREATIVE DEVELOPMENT • DESIGN • ENGINEERING" />

            {/* Work Grid */}
            <section id="projects" className="py-32 px-6 md:px-20 bg-white text-black min-h-screen">
                <div className="flex justify-between items-end mb-20">
                    <h2 className="text-8xl font-black uppercase tracking-tighter leading-none">Selected<br />Works</h2>
                    <div className="hidden md:block text-xs font-mono">( 2023 — {new Date().getFullYear()} )</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
                    {userData.projects.map((proj, i) => (
                        <div key={proj.id} className={clsx("group cursor-pointer", i % 2 !== 0 && "md:mt-32")}>
                            <div className="w-full aspect-[4/3] bg-gray-200 mb-6 relative overflow-hidden">
                                { /* Placeholder for project image */}
                                <div className="absolute inset-0 bg-gray-300 group-hover:scale-105 transition-transform duration-700 ease-in-out"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-[#ff4d00] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <ArrowUpRight className="w-20 h-20" />
                                </div>
                            </div>
                            <div className="border-t border-black pt-4 flex justify-between items-start">
                                <div>
                                    <h3 className="text-3xl font-bold uppercase mb-2">{proj.title}</h3>
                                    <p className="text-sm font-mono max-w-xs">{proj.description}</p>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-xs font-mono mb-1">0{i + 1}</span>
                                    <span className="text-xs uppercase font-bold bg-black text-white px-2 py-1">{(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(','))[0]}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Marquee text="AVAILABLE FOR FREELANCE • FULLTIME • COLLABORATION" direction="right" />

            {/* Experience List */}
            <section id="about" className="py-32 px-6 md:px-20">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-4">
                        <h2 className="text-xs font-mono text-[#ff4d00] mb-8">/// BIOGRAPHY_</h2>
                        <div className="w-48 h-64 bg-gray-800 mb-8 grayscale hover:grayscale-0 transition-all duration-500">
                            {userData.profileImage && <img src={userData.profileImage} className="w-full h-full object-cover" />}
                        </div>
                    </div>
                    <div className="md:col-span-8">
                        {userData.experience.map(exp => (
                            <div key={exp.id} className="border-b border-gray-800 py-12 group hover:px-4 transition-all duration-300 cursor-none">
                                <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                                    <h3 className="text-4xl md:text-6xl font-bold uppercase text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-500 group-hover:from-white group-hover:to-white transition-all">{exp.role}</h3>
                                    <span className="font-mono text-[#ff4d00]">{exp.duration}</span>
                                </div>
                                <div className="flex justify-between items-start">
                                    <span className="text-xl">{exp.company}</span>
                                    <p className="max-w-md text-gray-500 text-sm">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h2 className="text-xs font-mono text-[#ff4d00] mb-8 mt-20">/// ACADEMICS_</h2>
                    {userData.education.map(edu => (
                        <div key={edu.id} className="border-b border-gray-800 py-12 group hover:px-4 transition-all duration-300">
                            <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                                <h3 className="text-3xl md:text-5xl font-bold uppercase text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-500 group-hover:from-white group-hover:to-white transition-all">{edu.institution}</h3>
                                <span className="font-mono text-[#ff4d00]">{edu.startDate} — {edu.endDate || 'Present'}</span>
                            </div>
                            <div className="flex justify-between items-start">
                                <span className="text-xl text-gray-400">{edu.degree}</span>
                                {edu.score && <span className="text-[#ff4d00] font-mono">:: {edu.score}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </section >

            <footer className="h-[50vh] bg-[#ff4d00] text-black flex flex-col justify-center items-center text-center p-6">
                <h2 className="text-[10vw] font-black uppercase tracking-tighter leading-none mb-8">
                    Let's Talk
                </h2>
                <div className="flex gap-8 text-xl font-bold uppercase tracking-widest">
                    <a href={`mailto:${userData.email}`} className="border-b-2 border-black pb-1 hover:text-white hover:border-white transition-colors">Email</a>
                    {userData.links.linkedin && <a href={userData.links.linkedin} className="border-b-2 border-black pb-1 hover:text-white hover:border-white transition-colors">LinkedIn</a>}
                </div>
            </footer>

        </div >
    );
}
