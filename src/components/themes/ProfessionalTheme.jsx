import { usePortfolio } from '../../context/PortfolioContext';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export default function ProfessionalTheme() {
    const { userData, currentColor } = usePortfolio();

    // Professional typically uses Slate/Gray + a subtle accent. 
    // We'll use the user's selected color but muted.

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-serif">
            {/* Header */}
            <header className="bg-white border-b-2 border-gray-200 shadow-sm">
                <div className="max-w-5xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center">
                    <div className="text-center md:text-left flex items-center gap-6">
                        {userData.profileImage && (
                            <img src={userData.profileImage} alt="Profile" className="w-24 h-24 rounded-lg object-cover shadow-sm border border-gray-200" />
                        )}
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-2 uppercase tracking-wide">{userData.fullName || 'Firstname Lastname'}</h1>
                            <h2 className="text-lg text-gray-600 italic">{userData.about ? userData.about.split('.')[0] : 'Professional Title'}</h2>
                        </div>
                    </div>
                    <div className="mt-8 md:mt-0 flex flex-col items-center md:items-end space-y-1 text-sm text-gray-600 font-sans">
                        <div className="flex items-center space-x-2">
                            <span>{userData.email}</span>
                            <Mail className="w-4 h-4" />
                        </div>
                        {userData.phone && (
                            <div className="flex items-center space-x-2">
                                <span>{userData.phone}</span>
                                <Phone className="w-4 h-4" />
                            </div>
                        )}
                        <div className="flex space-x-4 mt-2">
                            {userData.links.linkedin && <a href={userData.links.linkedin} className="text-blue-700 hover:underline">LinkedIn</a>}
                            {userData.links.github && <a href={userData.links.github} className="text-gray-900 hover:underline">GitHub</a>}
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-8 py-12 space-y-16">

                {/* About */}
                <section>
                    <h3 className="text-xl font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-4 text-gray-900">Professional Summary</h3>
                    <p className="text-gray-700 leading-relaxed max-w-3xl">
                        {userData.about}
                    </p>
                </section>

                {/* Experience */}
                {userData.experience.length > 0 && (
                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-6 text-gray-900">Work Experience</h3>
                        <div className="space-y-8">
                            {userData.experience.map(exp => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="text-lg font-bold text-gray-900">{exp.role}</h4>
                                        <span className="font-sans text-sm text-gray-500">{exp.duration}</span>
                                    </div>
                                    <div className="text-gray-800 font-medium mb-2">{exp.company}</div>
                                    <p className="text-gray-700 leading-relaxed font-sans text-sm">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {userData.projects.length > 0 && (
                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-6 text-gray-900">Key Projects</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {userData.projects.map(proj => (
                                <div key={proj.id} className="bg-white border border-gray-200 p-6 shadow-sm">
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                                        {proj.title}
                                        {proj.link && <a href={proj.link} className="text-sm font-normal text-blue-600 ml-2 hover:underline" target='_blank'>(Link)</a>}
                                    </h4>
                                    <p className="text-gray-600 text-sm font-sans mb-3">{proj.description}</p>
                                    <p className="text-xs text-gray-500 font-sans uppercase tracking-wide">Tech: {Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills & Education */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-4 text-gray-900">Education</h3>
                        <div className="space-y-4">
                            {userData.education.map(edu => (
                                <div key={edu.id}>
                                    <div className="font-bold text-gray-900">{edu.institution}</div>
                                    <div className="text-gray-800">{edu.degree}</div>
                                    <div className="text-sm text-gray-500 font-sans">
                                        {edu.startDate} - {edu.endDate || 'Present'}
                                    </div>
                                    {edu.score && <div className="text-sm text-gray-800 font-sans mt-1">Score: {edu.score}</div>}
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-4 text-gray-900">Technical Skills</h3>
                        <ul className="list-disc list-inside font-sans text-gray-700 grid grid-cols-2 gap-2">
                            {userData.skills.map((skill, i) => (
                                <li key={i}>{skill}</li>
                            ))}
                        </ul>
                    </section>
                </div>

            </main >

            <footer className="bg-gray-900 text-white text-center py-8 font-sans text-sm mt-12">
                <p>© {new Date().getFullYear()} {userData.fullName}. All Rights Reserved.</p>
            </footer>
        </div >
    );
}
