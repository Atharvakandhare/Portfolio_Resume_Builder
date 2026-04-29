import React from 'react';
import { BentoGrid, BentoGridItem } from './BentoGrid';
import { Code2, Briefcase } from 'lucide-react';

export default function SkillsBento({ userData }) {
    if (!userData?.skills?.length) return null;

    return (
        <section className="py-20 px-4 bg-neutral-950">
            <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 to-neutral-500">
                Expertise & Highlights
            </h2>
            <BentoGrid>
                {userData.skills.slice(0, 3).map((skill, i) => (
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
    );
}
