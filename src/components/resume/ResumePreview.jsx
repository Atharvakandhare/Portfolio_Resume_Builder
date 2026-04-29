import { useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function ResumePreview() {
    const { userData } = usePortfolio();
    const resumeRef = useRef();

    return (
        <div className="bg-white shadow-lg w-[210mm] min-h-[297mm] p-[10mm] mx-auto text-sm" id="resume-preview">
            {/* Header */}
            <div className="border-b pb-4 mb-4">
                <h1 className="text-3xl font-bold text-gray-800 uppercase tracking-wide">{userData.fullName || 'Your Name'}</h1>
                <p className="text-lg text-indigo-600 font-medium">{userData.title || 'Professional Title'}</p>
                <div className="flex gap-4 mt-2 text-gray-600 text-xs">
                    {userData.email && <span>{userData.email}</span>}
                    {userData.phone && <span>• {userData.phone}</span>}
                    {userData.links.linkedin && <span>• {userData.links.linkedin}</span>}
                    {userData.links.github && <span>• {userData.links.github}</span>}
                </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
                {userData.about && (
                    <section>
                        <h2 className="text-sm font-bold text-gray-700 uppercase border-b border-gray-200 pb-1 mb-2">Professional Summary</h2>
                        <p className="text-gray-600 leading-relaxed text-xs">{userData.about}</p>
                    </section>
                )}

                {userData.experience && userData.experience.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-gray-700 uppercase border-b border-gray-200 pb-1 mb-2">Experience</h2>
                        <div className="space-y-4">
                            {userData.experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-bold text-gray-800">{exp.role}</h3>
                                        <span className="text-xs text-gray-500 font-medium">
                                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                        </span>
                                    </div>
                                    <p className="text-indigo-600 font-medium text-xs mb-1">{exp.company}</p>
                                    <p className="text-gray-600 text-xs whitespace-pre-line">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {userData.projects && userData.projects.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-gray-700 uppercase border-b border-gray-200 pb-1 mb-2">Projects</h2>
                        <div className="space-y-3">
                            {userData.projects.map((proj) => (
                                <div key={proj.id}>
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-bold text-gray-800">
                                            {proj.title}
                                            {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="ml-1 text-indigo-500 text-[10px] font-normal no-print underline">Link</a>}
                                        </h3>
                                    </div>
                                    <p className="text-gray-500 text-[10px] italic mb-0.5">{proj.technologies}</p>
                                    <p className="text-gray-600 text-xs">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {userData.education && userData.education.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-gray-700 uppercase border-b border-gray-200 pb-1 mb-2">Education</h2>
                            <div className="space-y-2">
                                {userData.education.map((edu) => (
                                    <div key={edu.id}>
                                        <h3 className="font-bold text-gray-800">{edu.institution}</h3>
                                        <p className="text-xs text-indigo-600">{edu.degree}</p>
                                        <div className="flex justify-between text-[10px] text-gray-500 mt-0.5">
                                            <span>{edu.startDate} - {edu.endDate}</span>
                                            {edu.score && <span>{edu.score}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {userData.skills && userData.skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-gray-700 uppercase border-b border-gray-200 pb-1 mb-2">Skills</h2>
                            <div className="flex flex-wrap gap-x-2 gap-y-1">
                                {userData.skills.map((skill, index) => (
                                    <span key={index} className="text-xs text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>

            <style>
                {`
                    @media print {
                        body * {
                            visibility: hidden;
                        }
                        #resume-preview, #resume-preview * {
                            visibility: visible;
                        }
                        #resume-preview {
                            position: absolute;
                            left: 0;
                            top: 0;
                            width: 100%;
                            margin: 0;
                            padding: 20px;
                            box-shadow: none;
                        }
                        .no-print {
                            display: none !important;
                        }
                    }
                `}
            </style>
        </div>
    );
}
