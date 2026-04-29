import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';

export default function HeroTheme() {
    const { userData } = usePortfolio();

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-yellow-500 selection:text-black">

            {/* Massive Hero Section */}
            <div className="h-screen flex flex-col justify-center px-6 md:px-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-zinc-900 to-transparent z-0"></div>

                <div className="relative z-10 max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-xl md:text-2xl text-yellow-500 font-bold mb-4 tracking-wider uppercase pl-1">Hello, I am</h2>
                        <h1 className="text-6xl md:text-9xl font-black mb-6 leading-tight tracking-tighter mix-blend-difference break-words">
                            {userData.fullName.split(' ')[0]}<br />
                            <span className="text-zinc-700">{userData.fullName.split(' ').slice(1).join(' ')}</span>
                        </h1>
                        <p className="text-2xl md:text-3xl text-zinc-400 max-w-2xl font-light mb-12 leading-relaxed border-l-4 border-yellow-500 pl-6">
                            {userData.about}
                        </p>

                        <div className="flex gap-8 items-center">
                            <a href="#work" className="text-xl font-bold hover:text-yellow-500 flex items-center gap-2 transition-colors group">
                                See Work <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                            </a>
                            <a href={`mailto:${userData.email}`} className="text-xl text-zinc-500 hover:text-white transition-colors">
                                Contact Me
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Content Section */}
            <div id="work" className="bg-white text-black py-32 px-6 md:px-20">
                <div className="max-w-6xl mx-auto">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
                        <div>
                            <h3 className="text-5xl font-black mb-12 tracking-tighter">My Craft</h3>
                            <p className="text-lg text-gray-600 leading-relaxed mb-8">
                                I build digital products with a focus on typography, interaction, and clean code. Every project is an opportunity to solve a problem.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                {userData.skills.map(skill => (
                                    <span key={skill} className="text-sm font-bold uppercase tracking-widest border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors cursor-default">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-12">
                            {userData.projects.map((proj, i) => (
                                <motion.div
                                    key={proj.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="border-t border-black pt-8 group"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <h4 className="text-3xl font-bold group-hover:text-yellow-600 transition-colors">{proj.title}</h4>
                                        <span className="text-xs font-mono bg-black text-white px-2 py-1">0{i + 1}</span>
                                    </div>
                                    <p className="text-gray-600 mb-4 font-serif text-lg">{proj.description}</p>
                                    <div className="flex justify-between items-center">
                                        <p className="text-xs uppercase font-bold text-gray-400">{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}</p>
                                        {proj.link && <a href={proj.link} target="_blank" className="font-bold underline decoration-2 decoration-yellow-500 underline-offset-4">Visit</a>}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="border-t-2 border-black pt-20">
                        <h3 className="text-5xl font-black mb-12 tracking-tighter">History</h3>
                        <div className="space-y-16">
                            {userData.experience.map(exp => (
                                <div key={exp.id} className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                    <div className="md:col-span-1 font-mono text-gray-500">{exp.duration}</div>
                                    <div className="md:col-span-3">
                                        <h4 className="text-3xl font-bold mb-2">{exp.role}</h4>
                                        <div className="text-xl text-yellow-600 font-bold mb-4">{exp.company}</div>
                                        <p className="text-gray-600 leading-relaxed max-w-xl">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <footer className="bg-black text-white py-20 px-6 md:px-20 text-center">
                <h2 className="text-4xl md:text-6xl font-black mb-8 opacity-20 hover:opacity-100 transition-opacity duration-500">
                    Ready to create?
                </h2>
                <a href={`mailto:${userData.email}`} className="inline-block text-xl border-b-2 border-yellow-500 pb-1 hover:text-yellow-500 transition-colors">
                    {userData.email}
                </a>
            </footer>

        </div>
    );
}
