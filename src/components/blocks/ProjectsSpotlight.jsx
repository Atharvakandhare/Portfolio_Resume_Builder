import React from 'react';
import SpotlightCard from './SpotlightCard';
import { Globe } from 'lucide-react';

export default function ProjectsSpotlight({ userData }) {
    if (!userData?.projects?.length) return null;

    return (
        <section className="py-20 px-4 bg-neutral-950">
            <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 to-neutral-500">
                Featured Projects
            </h2>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {userData.projects.map((project) => (
                    <SpotlightCard key={project.id} className="min-h-[300px] flex flex-col">
                        <div className="p-8 flex-1 flex flex-col relative z-20">
                            <Globe className="w-8 h-8 text-neutral-400 mb-4" />
                            <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                            <p className="text-neutral-400 mb-4 text-sm leading-relaxed flex-1">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {project.technologies?.split(',').map((tech, idx) => (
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
    );
}
