import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function CorporateResumeTheme() {
    const { userData, currentColor } = usePortfolio();

    const {
        fullName,
        email,
        phone,
        links,
        education,
        experience,
        skills,
        projects,
        about
    } = userData;

    return (
        <div className="min-h-screen bg-white text-gray-900 font-serif p-8 md:p-16 max-w-[210mm] mx-auto shadow-xl print:shadow-none print:p-[10mm] print:w-[210mm] print:max-w-[210mm] print:min-h-[297mm] print:mx-auto">
            {/* Header */}
            <header className="border-b-2 border-gray-900 pb-6 mb-8 text-center">
                <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">{fullName}</h1>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                    {email && <span>{email}</span>}
                    {phone && <span className="before:content-['•'] before:mr-4">{phone}</span>}
                    {links.linkedin && (
                        <span className="before:content-['•'] before:mr-4">
                            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
                        </span>
                    )}
                    {links.github && (
                        <span className="before:content-['•'] before:mr-4">
                            <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
                        </span>
                    )}
                </div>
            </header>

            {/* Summary */}
            {about && (
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-3">Professional Summary</h2>
                    <p className="text-sm leading-relaxed text-justify">{about}</p>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">Experience</h2>
                    <div className="space-y-6">
                        {experience.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg">{exp.company}</h3>
                                    <span className="text-sm text-gray-600 whitespace-nowrap">
                                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                    </span>
                                </div>
                                <div className="text-sm font-semibold italic mb-2">{exp.role}</div>
                                <div className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
                                    {exp.description}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects - Optional for Resumes, but good to have */}
            {projects?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">Key Projects</h2>
                    <div className="space-y-4">
                        {projects.map((project) => (
                            <div key={project.id}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">{project.title}</h3>
                                    {project.link && (
                                        <a href={project.link} className="text-xs text-blue-800 hover:underline">View Project</a>
                                    )}
                                </div>
                                <p className="text-sm text-gray-700 mt-1">{project.description}</p>
                                {project.technologies && (
                                    <p className="text-xs text-gray-500 mt-1">Tech: {Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education?.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">Education</h2>
                    <div className="space-y-4">
                        {education.map((edu) => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">{edu.institution}</h3>
                                    <span className="text-sm text-gray-600">
                                        {edu.startDate} - {edu.endDate}
                                    </span>
                                </div>
                                <div className="text-sm italic">{edu.degree}</div>
                                {edu.score && <div className="text-sm text-gray-500">Score: {edu.score}</div>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {skills?.length > 0 && (
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {skills.map((skill, index) => (
                            <span key={index} className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-gray-900 rounded-full mr-2"></span>
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
