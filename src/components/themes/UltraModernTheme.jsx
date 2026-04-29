import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import HeroModern from '../blocks/HeroModern';
import { BentoGrid, BentoGridItem } from '../blocks/BentoGrid';
import SpotlightCard from '../blocks/SpotlightCard';
import { Code2, Briefcase, GraduationCap, Globe } from 'lucide-react';

export default function UltraModernTheme() {
    const { userData } = usePortfolio();

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500 selection:text-white">

            {/* 1. Modern Hero Section */}
            <HeroModern userData={userData} />

            <div className="max-w-7xl mx-auto px-4 py-20 space-y-32">

                {/* 2. Skills & Highlights (Bento Grid) */}
                <section>
                    <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 to-neutral-500">
                        Expertise & Highlights
                    </h2>
                    <BentoGrid>
                        {/* Example mapping skills to bento items - getting first 6 skills */}
                        {userData.skills?.slice(0, 3).map((skill, i) => (
                            <BentoGridItem
                                key={i}
                                title={skill}
                                description="Core technical competency"
                                header={<div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-neutral-700"></div>}
                                icon={<Code2 className="h-4 w-4 text-neutral-500" />}
                                className={i === 0 || i === 3 ? "md:col-span-2" : ""}
                            />
                        ))}
                        {/* Static fillers if not enough skills, or specific bio data */}
                        <BentoGridItem
                            title="Experience"
                            description={`${userData.experience?.length || 0} Years in Industry`}
                            header={<div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/30"></div>}
                            icon={<Briefcase className="h-4 w-4 text-neutral-500" />}
                        />
                    </BentoGrid>
                </section>

                {/* 3. Projects (Spotlight Cards) */}
                {userData.projects?.length > 0 && (
                    <section>
                        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 to-neutral-500">
                            Featured Projects
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {userData.projects.map((project) => (
                                <SpotlightCard key={project.id} className="min-h-[300px] flex flex-col">
                                    <div className="p-8 flex-1 flex flex-col relative z-20">
                                        <Globe className="w-8 h-8 text-neutral-400 mb-4" />
                                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                        <p className="text-neutral-400 mb-4 text-sm leading-relaxed flex-1">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {(Array.isArray(project.technologies) ? project.technologies : (project.technologies || '').split(',')).map((tech, idx) => (
                                                <span key={idx} className="px-2 py-1 rounded-md bg-neutral-800 border border-neutral-700 text-xs text-neutral-300">
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </SpotlightCard>
                            ))}
                        </div>
                    </section>
                )}

                {/* 4. Experience Timeline (Simple Vertical) */}
                {userData.experience?.length > 0 && (
                    <section className="max-w-4xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 to-neutral-500">
                            Work History
                        </h2>
                        <div className="space-y-8">
                            {userData.experience.map((exp, idx) => (
                                <div key={idx} className="relative pl-8 border-l border-neutral-800">
                                    <div className="absolute -left-1.5 top-2 w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                    <h4 className="text-lg text-indigo-400 mb-2">{exp.company}</h4>
                                    <p className="text-sm text-neutral-500 mb-4">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                                    <p className="text-neutral-400 leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>

            <footer className="text-center py-10 text-neutral-600 text-sm border-t border-neutral-900 bg-neutral-950">
                <p>Designed with the Ultra Modern Block System</p>
            </footer>
        </div>
    );
}
