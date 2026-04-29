import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Github, Linkedin, Mail, ExternalLink, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

export default function BentoTheme() {
    const { userData, isStatic } = usePortfolio();

    const fadeInProps = isStatic ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
    const popInProps = isStatic ? {} : { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 } };
    const scrollProps = isStatic ? {} : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 } };

    const cardClass = "bg-white dark:bg-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-zinc-800 h-full overflow-hidden relative";

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100 p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 grid-rows-auto gap-4 md:gap-6">

                {/* 1. Large Profile Card (4x2 or 3x2) */}
                <motion.div
                    {...fadeInProps}
                    className={clsx(cardClass, "md:col-span-4 lg:col-span-4 row-span-2")}
                >
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start h-full">
                        {userData.profileImage && (
                            <img src={userData.profileImage} alt="Profile" className="w-32 h-32 md:w-48 md:h-48 rounded-2xl object-cover shadow-sm" />
                        )}
                        <div className="flex-1 flex flex-col justify-center h-full text-center md:text-left">
                            <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">{userData.fullName}</h1>
                            <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-2xl font-medium leading-relaxed">
                                {userData.about}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* 2. Social Links (Vertical list or small boxes) */}
                <motion.div
                    {...popInProps}
                    transition={{ delay: 0.1 }}
                    className={clsx(cardClass, "md:col-span-2 lg:col-span-2 bg-indigo-600 !text-white !border-none")}
                >
                    <div className="flex flex-col justify-center h-full space-y-4">
                        <h3 className="text-2xl font-bold opacity-80">Connect</h3>
                        <div className="flex gap-4">
                            {userData.links.github && <a href={userData.links.github} target="_blank" className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-all"><Github className="w-6 h-6" /></a>}
                            {userData.links.linkedin && <a href={userData.links.linkedin} target="_blank" className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-all"><Linkedin className="w-6 h-6" /></a>}
                            <a href={`mailto:${userData.email}`} className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-all"><Mail className="w-6 h-6" /></a>
                        </div>
                    </div>
                </motion.div>

                {/* 3. Skills Cloud (Auto-flowing) */}
                <motion.div
                    {...fadeInProps}
                    transition={{ delay: 0.2 }}
                    className={clsx(cardClass, "md:col-span-2 lg:col-span-2 row-span-1")}
                >
                    <h3 className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs mb-4">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                        {userData.skills.map(skill => (
                            <span key={skill} className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 rounded-lg text-sm font-medium">
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* 4. Projects (Individual Cards) */}
                {userData.projects.map((proj, i) => (
                    <motion.div
                        key={proj.id}
                        {...scrollProps}
                        transition={{ delay: 0.3 + (i * 0.1) }}
                        className={clsx(cardClass, "md:col-span-2 row-span-1 group cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-800")}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-lg">
                                <ExternalLink className="w-5 h-5" />
                            </div>
                            {proj.link && (
                                <a href={proj.link} target="_blank" className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-black text-white rounded-full">
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                            )}
                        </div>
                        {proj.image ? (
                            <div className="flex-1 mb-4 rounded-xl overflow-hidden">
                                <img src={proj.image} alt={proj.title} className="w-full h-32 object-cover" />
                            </div>
                        ) : null}
                        <div>
                            <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3">{proj.description}</p>
                        </div>
                    </motion.div>
                ))}

                {/* 5. Experience (Tall Card) */}
                <motion.div
                    {...scrollProps}
                    className={clsx(cardClass, "md:col-span-2 lg:col-span-2 row-span-2")}
                >
                    <h3 className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs mb-6">Experience</h3>
                    <div className="space-y-6">
                        {userData.experience.map(exp => (
                            <div key={exp.id} className="border-l-2 border-gray-200 dark:border-zinc-700 pl-4">
                                <h4 className="font-bold">{exp.role}</h4>
                                <p className="text-sm text-gray-500">{exp.company}</p>
                                <p className="text-xs text-gray-400 mt-1">{exp.duration}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* 6. Education (Small Card) */}
                <motion.div
                    {...scrollProps}
                    className={clsx(cardClass, "md:col-span-2 lg:col-span-2")}
                >
                    <h3 className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs mb-4">Education</h3>
                    {userData.education.map(edu => (
                        <div key={edu.id} className="mb-4 last:mb-0">
                            <div className="font-bold">{edu.institution}</div>
                            <div className="text-sm text-gray-500">{edu.degree}</div>
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-xs text-gray-400">{edu.startDate} - {edu.endDate || 'Present'}</span>
                                {edu.score && <span className="text-xs font-bold bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 rounded">{edu.score}</span>}
                            </div>
                        </div>
                    ))}
                </motion.div>

            </div>

            <footer className="text-center mt-12 text-gray-400 text-sm">
                Generated with Bento UI
            </footer>
        </div>
    );
}
