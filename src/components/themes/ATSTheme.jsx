import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function ATSTheme() {
    const { userData } = usePortfolio();

    return (
        <div className="min-h-screen bg-white text-black p-8 md:p-12 font-sans" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
            <div className="max-w-3xl mx-auto space-y-6">

                {/* Header: Name and Contact */}
                <header className="text-center border-b-2 border-black pb-4">
                    <h1 className="text-3xl font-bold uppercase tracking-wide mb-2">{userData.fullName}</h1>
                    <div className="flex flex-wrap justify-center gap-4 text-sm">
                        {userData.email && <span>{userData.email}</span>}
                        {userData.phone && <span>| {userData.phone}</span>}
                        {userData.links.linkedin && <span>| <a href={userData.links.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a></span>}
                        {userData.links.github && <span>| <a href={userData.links.github} target="_blank" rel="noreferrer" className="underline">GitHub</a></span>}
                    </div>
                </header>

                {/* Professional Summary */}
                {userData.about && (
                    <section>
                        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-2">Professional Summary</h2>
                        <p className="text-sm leading-relaxed text-justify">
                            {userData.about}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {userData.experience.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Work Experience</h2>
                        <div className="space-y-4">
                            {userData.experience.map((exp, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-base">{exp.role}</h3>
                                        <span className="text-sm font-medium">{exp.startDate} – {exp.endDate || 'Present'}</span>
                                    </div>
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h4 className="italic text-sm">{exp.company}</h4>
                                        {/* Location could go here if available */}
                                    </div>
                                    <p className="text-sm leading-relaxed whitespace-pre-line text-justify">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects (Standardized like Experience) */}
                {userData.projects.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Projects</h2>
                        <div className="space-y-4">
                            {userData.projects.map((proj, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-base">{proj.title}</h3>
                                            {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs underline">[Link]</a>}
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 italic mb-1">
                                        {Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}
                                    </p>
                                    <p className="text-sm leading-relaxed text-justify">
                                        {proj.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {userData.education.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Education</h2>
                        <div className="space-y-2">
                            {userData.education.map((edu, i) => (
                                <div key={i} className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-sm">{edu.institution}</h3>
                                        <p className="text-sm italic">{edu.degree}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-sm block">{edu.startDate} – {edu.endDate}</span>
                                        {edu.score && <span className="text-xs block">GPA/Score: {edu.score}</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {userData.skills.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-2">Skills</h2>
                        <p className="text-sm leading-relaxed">
                            {userData.skills.join(' • ')}
                        </p>
                    </section>
                )}

            </div>
        </div>
    );
}
