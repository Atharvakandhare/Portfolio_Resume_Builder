import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ExternalLink } from 'lucide-react';

export default function NewsTheme() {
    const { userData } = usePortfolio();
    const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="min-h-screen bg-[#f4f1ea] text-[#1a1a1a] font-serif p-2 md:p-6 lg:p-12 overflow-x-hidden selection:bg-black selection:text-white">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700;900&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Lato:wght@300;400;700;900&display=swap');
                .font-head { font-family: 'Playfair Display', serif; }
                .font-body { font-family: 'Frank Ruhl Libre', serif; }
                .font-sans { font-family: 'Lato', sans-serif; }
            `}</style>

            <div className="max-w-6xl mx-auto bg-white shadow-xl border-x border-[#dcdcdc] min-h-screen relative">

                {/* Top Ticker */}
                <div className="bg-[#1a1a1a] text-white overflow-hidden py-2 px-4 whitespace-nowrap sticky top-0 z-50">
                    <div className="inline-block animate-[scroll_20s_linear_infinite] font-sans text-xs font-bold tracking-widest uppercase">
                        <span className="text-[#f4f1ea] mx-4">BREAKING:</span> {userData.fullName} releases new portfolio •
                        <span className="text-[#f4f1ea] mx-4">SKILLS:</span> {userData.skills.join(' • ')} •
                        <span className="text-[#f4f1ea] mx-4">CONTACT:</span> {userData.email} •
                        <span className="text-[#f4f1ea] mx-4">UPDATES:</span> Open to work immediately •
                        <span className="text-[#f4f1ea] mx-4">BREAKING:</span> {userData.fullName} releases new portfolio •
                        <span className="text-[#f4f1ea] mx-4">SKILLS:</span> {userData.skills.join(' • ')}
                    </div>
                </div>

                <div className="p-6 md:p-12">
                    {/* Masthead */}
                    <header className="border-b-4 border-black pb-6 mb-12 text-center">
                        <div className="flex justify-between items-end border-b border-black pb-2 mb-4 text-[10px] md:text-xs font-sans font-bold uppercase tracking-widest text-[#444]">
                            <span>Vol. {new Date().getFullYear()}, No. 1</span>
                            <span>{userData.location || 'Global Edition'}</span>
                            <span>{dateStr}</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-head font-black uppercase tracking-tight leading-[0.85] mb-6">
                            The Daily<br />Portfolio
                        </h1>
                        <div className="flex justify-center items-center gap-6 font-sans text-xs font-bold uppercase tracking-widest border-t border-b border-black py-3">
                            <span className="flex-1 text-right">By {userData.fullName}</span>
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                            <span className="flex-1 text-left">Read Time: 5 min</span>
                        </div>
                    </header>

                    {/* Main Story (Hero) */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 border-b border-black pb-12">
                        <div className="md:col-span-8">
                            <h2 className="text-4xl md:text-6xl font-head font-bold italic leading-tight mb-6">
                                "{userData.fullName} Redefines Digital Excellence"
                            </h2>
                            <div className="columns-1 md:columns-2 gap-8 font-body text-lg text-justify leading-relaxed">
                                <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-[-6px] first-letter:font-head">
                                    {userData.about}
                                </p>
                                <p className="mt-4">
                                    In a world of generic templates, this portfolio brings a refreshing return to classic typography and structured layouts. The developer, known for their work in {userData.skills[0] || 'web development'}, continues to push boundaries.
                                </p>
                            </div>
                        </div>
                        <div className="md:col-span-4">
                            {userData.profileImage ? (
                                <div className="border border-gray-300 p-1 mb-2 bg-[#f4f4f4]">
                                    <img src={userData.profileImage} alt="Profile" className="w-full h-auto grayscale contrast-125 brightness-90 sepia-[0.2]" />
                                    <p className="font-sans text-[10px] uppercase text-gray-500 mt-2 text-right">Fig 1.1 — The Creator</p>
                                </div>
                            ) : (
                                <div className="w-full h-64 border-4 border-double border-black flex items-center justify-center bg-gray-100 mb-2">
                                    <span className="font-head italic text-2xl">Portrait N/A</span>
                                </div>
                            )}

                            <div className="border-t-2 border-black mt-6 pt-4">
                                <h3 className="font-sans font-black uppercase text-sm mb-3">Quick Facts</h3>
                                <ul className="text-sm font-sans space-y-2">
                                    <li><strong>Role:</strong> {userData.experience[0]?.role || 'Developer'}</li>
                                    <li><strong>Based:</strong> {userData.location || 'Remote'}</li>
                                    <li><strong>Email:</strong> {userData.email}</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Content Columns */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Projects Column (Double width) */}
                        <div className="lg:col-span-2">
                            <h3 className="font-sans font-black uppercase text-lg border-b-2 border-black mb-6 inline-block bg-black text-white px-2">Project Reports</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                                {userData.projects.map((proj) => (
                                    <article key={proj.id} className="border-b border-gray-200 pb-8">
                                        {proj.image && (
                                            <div className="mb-4 overflow-hidden border border-gray-200">
                                                <img src={proj.image} alt={proj.title} className="w-full h-40 object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                                            </div>
                                        )}
                                        <h4 className="text-2xl font-head font-bold mb-2 leading-tight">{proj.title}</h4>
                                        <p className="font-body text-md text-gray-800 leading-snug mb-3">
                                            {proj.description}
                                        </p>
                                        <div className="flex justify-between items-center mt-3">
                                            <span className="font-sans text-[10px] font-bold uppercase text-gray-500">{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}</span>
                                            {proj.link && (
                                                <a href={proj.link} target="_blank" className="font-sans text-[10px] font-bold uppercase underline hover:text-red-700 flex items-center gap-1">
                                                    Read Full Story <ExternalLink className="w-3 h-3" />
                                                </a>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar Column */}
                        <div className="lg:col-span-1 lg:border-l lg:border-gray-300 lg:pl-12">
                            {/* Skills */}
                            <div className="mb-12">
                                <h3 className="font-sans font-black uppercase text-sm border-b border-black mb-4">Classifieds / Skills</h3>
                                <div className="font-sans text-xs font-bold leading-6 text-justify">
                                    {userData.skills.map((skill, i) => (
                                        <span key={i} className="inline-block mr-1">
                                            {skill.toUpperCase()}{i !== userData.skills.length - 1 ? ',' : ''}
                                        </span>
                                    ))}
                                    <span className="text-gray-400 block mt-2 text-[10px] font-normal uppercase italic">-- End of List --</span>
                                </div>
                            </div>

                            {/* Experience */}
                            <div className="mb-12">
                                <h3 className="font-sans font-black uppercase text-sm border-b border-black mb-4">Career Timeline</h3>
                                <div className="space-y-6">
                                    {userData.experience.map((exp, i) => (
                                        <div key={i}>
                                            <h5 className="font-head font-bold text-lg leading-none mb-1">{exp.role}</h5>
                                            <div className="font-sans text-[10px] font-bold uppercase text-gray-500 mb-2">
                                                {exp.company} • {exp.duration}
                                            </div>
                                            <p className="font-body text-sm leading-snug text-gray-700">
                                                {exp.description.substring(0, 100)}...
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Education */}
                            <div>
                                <h3 className="font-sans font-black uppercase text-sm border-b border-black mb-4">Education</h3>
                                <div className="space-y-4">
                                    {userData.education.map((edu, i) => (
                                        <div key={i} className="bg-gray-100 p-3 border border-gray-200">
                                            <h5 className="font-head font-bold text-md leading-none mb-1">{edu.institution}</h5>
                                            <p className="font-sans text-[10px] uppercase text-gray-500">{edu.degree}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>

                    <footer className="mt-16 border-t-8 border-black pt-6 flex flex-col md:flex-row justify-between items-center font-sans text-xs font-bold tracking-widest uppercase text-gray-400">
                        <div>&copy; {new Date().getFullYear()} The Daily Portfolio</div>
                        <div className="mt-2 md:mt-0">Printed in HTML5 • Developed with React</div>
                    </footer>
                </div>
            </div>
            <style>{`
                @keyframes scroll {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(-100%); }
                }
            `}</style>
        </div>
    );
}
