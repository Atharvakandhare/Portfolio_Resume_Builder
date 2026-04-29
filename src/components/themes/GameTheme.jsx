import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Sword, Shield, Map, Scroll, Gem } from 'lucide-react';
import clsx from 'clsx';

export default function GameTheme() {
    const { userData } = usePortfolio();

    const Panel = ({ children, title, className }) => (
        <div className={clsx("bg-[#2c2137] border-4 border-[#a38b5d] rounded-lg shadow-[0_0_0_2px_#000] overflow-hidden relative", className)}>
            <div className="bg-[#463554] px-4 py-2 border-b-4 border-[#a38b5d] flex items-center justify-between">
                <h3 className="font-bold text-[#e6d5b8] uppercase tracking-widest font-mono text-sm shadow-black drop-shadow-md">{title}</h3>
                <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500 border border-black"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500 border border-black"></div>
                </div>
            </div>
            <div className="p-4">
                {children}
            </div>
            {/* Corner screws */}
            <div className="absolute top-1 left-1 w-1 h-1 bg-[#a38b5d] rounded-full"></div>
            <div className="absolute top-1 right-1 w-1 h-1 bg-[#a38b5d] rounded-full"></div>
            <div className="absolute bottom-1 left-1 w-1 h-1 bg-[#a38b5d] rounded-full"></div>
            <div className="absolute bottom-1 right-1 w-1 h-1 bg-[#a38b5d] rounded-full"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#1a1221] text-[#e6d5b8] font-sans p-4 md:p-8" style={{ backgroundImage: 'radial-gradient(circle at center, #2a1e35 0%, #1a1221 100%)' }}>
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Panel: Character Sheet */}
                <div className="lg:col-span-4 space-y-6">
                    <Panel title="Character Profile">
                        <div className="flex flex-col items-center mb-6">
                            <div className="w-32 h-32 bg-[#1a1221] border-2 border-[#a38b5d] rounded md:rounded-lg mb-4 p-1">
                                {userData.profileImage ? (
                                    <img src={userData.profileImage} className="w-full h-full object-cover" alt="Avatar" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-4xl">🧙‍♂️</div>
                                )}
                            </div>
                            <h2 className="text-xl font-bold text-yellow-500 uppercase">{userData.fullName}</h2>
                            <p className="text-xs text-gray-400">Lvl. 99 Full Stack Mage</p>
                        </div>

                        <div className="space-y-4 font-mono text-sm">
                            <div className="bg-[#1a1221] p-3 rounded border border-[#463554]">
                                <div className="text-xs text-gray-500 mb-1">BIO</div>
                                <p className="leading-snug">{userData.about}</p>
                            </div>

                            <div>
                                <div className="flex justify-between text-xs mb-1"><span>HP</span> <span>100/100</span></div>
                                <div className="h-2 bg-[#1a1221] rounded-full overflow-hidden border border-gray-700">
                                    <div className="h-full bg-red-600 w-full"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1"><span>MP (Coffee)</span> <span>45/100</span></div>
                                <div className="h-2 bg-[#1a1221] rounded-full overflow-hidden border border-gray-700">
                                    <div className="h-full bg-blue-600 w-[45%]"></div>
                                </div>
                            </div>
                        </div>
                    </Panel>

                    <Panel title="Inventory (Skills)">
                        <div className="grid grid-cols-3 gap-2">
                            {userData.skills.map((skill, i) => (
                                <div key={i} className="bg-[#1a1221] p-2 rounded text-center border border-[#463554] hover:border-[#a38b5d] cursor-help group relative">
                                    <div className="text-xl mb-1">💎</div>
                                    <div className="text-[10px] uppercase truncate">{skill}</div>
                                </div>
                            ))}
                        </div>
                    </Panel>
                </div>

                {/* Right Panel: Main Quest Log */}
                <div className="lg:col-span-8 space-y-6">

                    <Panel title="Quest Log (Experience)">
                        <div className="space-y-4">
                            {userData.experience.map(exp => (
                                <div key={exp.id} className="flex gap-4 p-3 bg-black/20 rounded hover:bg-black/40 transition-colors">
                                    <div className="mt-1"><Scroll className="text-[#a38b5d] w-6 h-6" /></div>
                                    <div>
                                        <h4 className="font-bold text-yellow-500">{exp.role}</h4>
                                        <p className="text-xs text-gray-400 mb-2">{exp.company} • {exp.duration}</p>
                                        <p className="text-sm opacity-80">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Panel>

                    <Panel title="Achievements (Projects)">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {userData.projects.map(proj => (
                                <div key={proj.id} className="relative group bg-black/20 p-4 rounded border border-transparent hover:border-[#a38b5d] transition-all">
                                    <div className="absolute top-2 right-2 opacity-30 text-4xl">🏆</div>
                                    <h4 className="font-bold text-lg mb-1">{proj.title}</h4>
                                    <p className="text-xs text-gray-400 mb-3">{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}</p>
                                    <p className="text-sm opacity-90 mb-4">{proj.description}</p>
                                    {proj.link && (
                                        <a href={proj.link} target="_blank" className="inline-block bg-[#a38b5d] text-[#1a1221] text-xs font-bold px-3 py-1 rounded shadow hover:bg-[#b59d6e] uppercase">
                                            View Quest
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Panel>

                    <Panel title="Knowledge Base (Education)">
                        <div className="space-y-4">
                            {userData.education.map(edu => (
                                <div key={edu.id} className="relative pl-4 border-l-2 border-[#a38b5d]">
                                    <div className="text-[#e6d5b8] font-bold">{edu.institution}</div>
                                    <div className="text-xs text-gray-400">{edu.degree}</div>
                                    <div className="text-[10px] text-yellow-600 uppercase tracking-wider mt-1">{edu.startDate} - {edu.endDate || 'Present'}</div>
                                    {edu.score && <div className="text-xs text-green-400 mt-1">XP Gained: {edu.score}</div>}
                                </div>
                            ))}
                        </div>
                    </Panel>

                    <div className="text-center text-xs text-gray-500">
                        Autosaving... Do not turn off your console.
                    </div>

                </div>

            </div>
        </div>
    );
}
