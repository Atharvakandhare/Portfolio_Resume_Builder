import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

export default function MinimalTheme() {
    const { userData } = usePortfolio();

    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white pb-20">

            <div className="max-w-3xl mx-auto px-6 md:px-0 pt-32">

                {/* Header: Just Name and Role */}
                <motion.header
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-32"
                >
                    <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-2">{userData.fullName}</h1>
                    <p className="text-xl text-gray-500 font-light max-w-lg leading-relaxed">
                        {userData.about}
                    </p>
                    <div className="mt-8 flex gap-6 text-sm uppercase tracking-widest font-bold">
                        <a href={`mailto:${userData.email}`} className="hover:line-through transition-all">Email</a>
                        {userData.links.linkedin && <a href={userData.links.linkedin} target="_blank" className="hover:line-through transition-all">LinkedIn</a>}
                        {userData.links.github && <a href={userData.links.github} target="_blank" className="hover:line-through transition-all">GitHub</a>}
                    </div>
                </motion.header>

                {/* Content: Just Simple Lists */}
                <main className="space-y-24">

                    {/* Selected Work */}
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest mb-12 border-b border-black pb-4">Selected Work</h2>
                        <div className="space-y-16">
                            {userData.projects.map(proj => (
                                <motion.div
                                    key={proj.id}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ duration: 0.6 }}
                                    viewport={{ once: true }}
                                    className="group cursor-pointer"
                                >
                                    <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2">
                                        <h3 className="text-3xl font-light group-hover:italic transition-all">
                                            {proj.link ? <a href={proj.link} target="_blank">{proj.title}</a> : proj.title}
                                        </h3>
                                        <span className="text-xs text-gray-400 font-mono mt-2 md:mt-0">{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}</span>
                                    </div>
                                    {proj.image && (
                                        <motion.img
                                            src={proj.image}
                                            alt={proj.title}
                                            className="w-full md:w-2/3 h-64 object-cover mb-4 bg-gray-50 grayscale hover:grayscale-0 transition-all duration-500"
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            transition={{ delay: 0.2 }}
                                        />
                                    )}
                                    <p className="text-gray-600 font-light leading-relaxed max-w-2xl">{proj.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest mb-12 border-b border-black pb-4">Education</h2>
                        <div className="space-y-12">
                            {userData.education.map(edu => (
                                <motion.div
                                    key={edu.id}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex flex-col md:flex-row md:justify-between mb-2">
                                        <h3 className="text-xl font-medium">{edu.institution}</h3>
                                        <span className="text-sm text-gray-500 font-mono">
                                            {edu.startDate} - {edu.endDate || 'Present'}
                                        </span>
                                    </div>
                                    <div className="text-lg text-gray-800 mb-2 italic">{edu.degree}</div>
                                    {edu.score && <p className="text-gray-500 font-light text-sm">Score: {edu.score}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Experience */}
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest mb-12 border-b border-black pb-4">Experience</h2>
                        <div className="space-y-12">
                            {userData.experience.map(exp => (
                                <motion.div
                                    key={exp.id}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex flex-col md:flex-row md:justify-between mb-2">
                                        <h3 className="text-xl font-medium">{exp.role}</h3>
                                        <span className="text-sm text-gray-500 font-mono">{exp.duration}</span>
                                    </div>
                                    <div className="text-lg text-gray-800 mb-2 italic">{exp.company}</div>
                                    <p className="text-gray-500 font-light leading-relaxed">{exp.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Skills (Inline list) */}
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest mb-8 border-b border-black pb-4">Toolkit</h2>
                        <p className="text-xl md:text-2xl leading-relaxed font-light text-gray-800">
                            {userData.skills.join(', ')}.
                        </p>
                    </section>

                </main>

                <footer className="mt-32 pt-12 border-t border-gray-100 text-xs text-gray-400">
                    <p>{new Date().getFullYear()} — Minimalist Portfolio.</p>
                </footer>
            </div>
        </div>
    );
}
