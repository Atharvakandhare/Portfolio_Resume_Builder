import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Files, Folder, Search, GitBranch, Settings, X, Menu, ChevronRight, ChevronDown, Monitor, Share2, Play } from 'lucide-react';
import clsx from 'clsx';

// Icon helpers
const JS_ICON = <span className="text-yellow-400 font-bold text-xs bg-yellow-400/10 px-1 rounded">JS</span>;
const JSON_ICON = <span className="text-yellow-400 font-bold text-xs">{'{}'}</span>;
const MD_ICON = <span className="text-blue-400 font-bold text-xs">M↓</span>;
const CSS_ICON = <span className="text-blue-300 font-bold text-xs">#</span>;

export default function HackTheme() {
    const { userData } = usePortfolio();
    const [activeTab, setActiveTab] = useState('README.md');
    const [explorerOpen, setExplorerOpen] = useState(true);

    const tabs = [
        { id: 'README.md', type: 'md', content: 'about' },
        { id: 'projects.json', type: 'json', content: 'projects' },
        { id: 'experience.js', type: 'js', content: 'experience' },
        { id: 'skills.css', type: 'css', content: 'skills' },
    ];

    const renderEditorContent = () => {
        switch (activeTab) {
            case 'README.md':
                return (
                    <div className="text-gray-300 leading-relaxed max-w-3xl">
                        <h1 className="text-4xl font-bold text-blue-400 mb-6"># {userData.fullName}</h1>
                        {userData.profileImage && (
                            <img src={userData.profileImage} className="w-32 h-32 rounded-full float-right ml-6 border-2 border-blue-500/50 mb-4" alt="Profile" />
                        )}
                        <p className="mb-6 text-lg">{userData.about}</p>

                        <h2 className="text-2xl font-bold text-purple-400 mt-8 mb-4">## Contact</h2>
                        <ul className="space-y-2 list-item list-inside marker:text-gray-500">
                            <li><span className="text-blue-300">[Email]</span>(mailto:{userData.email})</li>
                            {userData.links.github && <li><span className="text-blue-300">[GitHub]</span>({userData.links.github})</li>}
                            {userData.links.linkedin && <li><span className="text-blue-300">[LinkedIn]</span>({userData.links.linkedin})</li>}
                        </ul>

                        <div className="mt-8 p-4 bg-blue-500/10 border-l-4 border-blue-500">
                            <strong className="text-blue-400">Info:</strong> You can browse other files in the explorer sidebar to see more details.
                        </div>
                    </div>
                );
            case 'projects.json':
                return (
                    <div className="font-mono text-sm leading-6">
                        <span className="text-yellow-400">const</span> <span className="text-blue-300">data</span> <span className="text-white">=</span> <span className="text-purple-400">{`{`}</span><br />
                        &nbsp;&nbsp;<span className="text-sky-300">"projects"</span>: <span className="text-purple-400">[</span><br />
                        {userData.projects.map((proj, i) => (
                            <div key={proj.id} className="ml-4">
                                <span className="text-purple-400">{`{`}</span><br />
                                &nbsp;&nbsp;<span className="text-sky-300">"id"</span>: <span className="text-green-300">{i + 1}</span>,<br />
                                &nbsp;&nbsp;<span className="text-sky-300">"name"</span>: <span className="text-orange-300">"{proj.title}"</span>,<br />
                                &nbsp;&nbsp;<span className="text-sky-300">"stack"</span>: <span className="text-orange-300">"{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}"</span>,<br />
                                &nbsp;&nbsp;<span className="text-sky-300">"description"</span>: <span className="text-orange-300">"{proj.description}"</span>{proj.link ? ',' : ''}<br />
                                {proj.link && <>&nbsp;&nbsp;<span className="text-sky-300">"url"</span>: <span className="text-orange-300">"<a href={proj.link} target="_blank" className="underline hover:text-orange-200">{proj.link}</a>"</span><br /></>}
                                <span className="text-purple-400">{`},`}</span>
                            </div>
                        ))}
                        &nbsp;&nbsp;<span className="text-purple-400">]</span><br />
                        <span className="text-purple-400">{`}`}</span>;
                    </div>
                );
            case 'experience.js':
                return (
                    <div className="font-mono text-sm leading-6">
                        <span className="text-gray-500">// Career timeline and roles</span><br />
                        {userData.experience.map((exp, i) => (
                            <div key={i} className="mb-6">
                                <span className="text-purple-400">class</span> <span className="text-yellow-300">{exp.company.replace(/\s+/g, '')}</span> <span className="text-purple-400">extends</span> <span className="text-yellow-300 text-italic">Experience</span> <span className="text-purple-400">{`{`}</span><br />
                                &nbsp;&nbsp;<span className="text-blue-300">constructor</span>() <span className="text-purple-400">{`{`}</span><br />
                                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-300">super</span>();<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-300">this</span>.<span className="text-sky-300">role</span> <span className="text-white">=</span> <span className="text-orange-300">'{exp.role}'</span>;<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-300">this</span>.<span className="text-sky-300">period</span> <span className="text-white">=</span> <span className="text-orange-300">'{exp.startDate} - {exp.endDate || 'Present'}'</span>;<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-300">this</span>.<span className="text-sky-300">tasks</span> <span className="text-white">=</span> <span className="text-orange-300">`{exp.description}`</span>;<br />
                                &nbsp;&nbsp;<span className="text-purple-400">{`}`}</span><br />
                                <span className="text-purple-400">{`}`}</span>
                            </div>
                        ))}
                    </div>
                );
            case 'skills.css':
                return (
                    <div className="font-mono text-sm leading-6">
                        <span className="text-gray-500">/* Core competencies and technologies */</span><br />
                        <span className="text-yellow-300">.skills-container</span> <span className="text-purple-400">{`{`}</span><br />
                        &nbsp;&nbsp;<span className="text-sky-300">display</span>: <span className="text-orange-300">flex</span>;<br />
                        &nbsp;&nbsp;<span className="text-sky-300">flex-wrap</span>: <span className="text-orange-300">wrap</span>;<br />
                        <span className="text-purple-400">{`}`}</span><br /><br />

                        {userData.skills.map((skill, i) => (
                            <div key={i}>
                                <span className="text-yellow-300">#{skill.toLowerCase().replace(/\s+/g, '-')}</span> <span className="text-purple-400">{`{`}</span><br />
                                &nbsp;&nbsp;<span className="text-sky-300">proficiency</span>: <span className="text-orange-300">high</span>;<br />
                                &nbsp;&nbsp;<span className="text-sky-300">type</span>: <span className="text-orange-300">tech-stack</span>;<br />
                                <span className="text-purple-400">{`}`}</span>
                            </div>
                        ))}
                    </div>
                );
            default:
                return null;
        }
    }

    return (
        <div style={{ backgroundColor: '#1e1e1e' }} className="flex h-screen w-full bg-[#1e1e1e] text-[#d4d4d4] font-sans overflow-hidden selection:bg-[#264f78]">
            {/* Inject Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap');
                .font-mono { font-family: 'Fira Code', monospace; }
                .font-sans { font-family: 'Inter', sans-serif; }
            `}</style>

            {/* Activity Bar (Icon Sidebar) */}
            <aside className="w-12 bg-[#333333] flex flex-col items-center py-4 gap-6 shrink-0 z-20">
                <div className="cursor-pointer border-l-2 border-white w-full flex justify-center py-1">
                    <Files className="w-6 h-6 text-white" />
                </div>
                <Search className="w-6 h-6 text-[#858585] hover:text-white transition-colors cursor-pointer" />
                <GitBranch className="w-6 h-6 text-[#858585] hover:text-white transition-colors cursor-pointer" />
                <div className="flex-1"></div>
                <Settings className="w-6 h-6 text-[#858585] hover:text-white transition-colors cursor-pointer" />
            </aside>

            {/* Primary Side Bar (Explorer) */}
            {explorerOpen && (
                <aside className="w-60 bg-[#252526] flex flex-col border-r border-[#1e1e1e] shrink-0 transition-all duration-300 absolute md:relative z-10 h-full shadow-2xl md:shadow-none">
                    <div className="h-9 flex items-center px-4 md:hidden">
                        <span className="text-xs uppercase font-bold text-[#bbbbbb]">Explorer</span>
                        <X className="w-4 h-4 ml-auto cursor-pointer" onClick={() => setExplorerOpen(false)} />
                    </div>
                    <div className="hidden md:flex h-9 items-center px-5 text-xs text-[#bbbbbb] uppercase tracking-wide">Explorer</div>

                    <div className="px-2">
                        <div className="flex items-center gap-1 cursor-pointer text-xs font-bold text-[#cccccc] mb-1">
                            <ChevronDown className="w-4 h-4" />
                            PORTFOLIO
                        </div>
                        <div className="pl-2 flex flex-col">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={clsx(
                                        "flex items-center gap-2 px-2 py-1 text-[13px] hover:bg-[#2a2d2e] w-full text-left transition-colors",
                                        activeTab === tab.id ? "bg-[#37373d] text-white" : "text-[#cccccc]"
                                    )}
                                >
                                    {tab.type === 'js' && JS_ICON}
                                    {tab.type === 'json' && JSON_ICON}
                                    {tab.type === 'md' && MD_ICON}
                                    {tab.type === 'css' && CSS_ICON}
                                    {tab.id}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-1 cursor-pointer text-xs font-bold text-[#cccccc] mt-4 mb-1">
                            <ChevronRight className="w-4 h-4" />
                            NODE_MODULES
                        </div>
                        <div className="flex items-center gap-1 cursor-pointer text-xs font-bold text-[#cccccc] mt-1 mb-1">
                            <ChevronRight className="w-4 h-4" />
                            PUBLIC
                        </div>
                    </div>
                </aside>
            )}

            {/* Editor Area */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#1e1e1e]">
                {/* Tab Bar */}
                <div className="h-9 bg-[#252526] flex items-center overflow-x-auto no-scrollbar">
                    <button className="h-full px-3 md:hidden text-gray-400 hover:text-white" onClick={() => setExplorerOpen(!explorerOpen)}>
                        <Menu className="w-4 h-4" />
                    </button>
                    {tabs.map(tab => (
                        <div
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "h-full px-3 flex items-center gap-2 text-[13px] border-r border-[#1e1e1e] cursor-pointer min-w-fit pr-8 relative group",
                                activeTab === tab.id ? "bg-[#1e1e1e] text-white" : "bg-[#2d2d2d] text-[#969696]"
                            )}
                        >
                            {tab.type === 'js' && JS_ICON}
                            {tab.type === 'json' && JSON_ICON}
                            {tab.type === 'md' && MD_ICON}
                            {tab.type === 'css' && CSS_ICON}
                            {tab.id}
                            {activeTab === tab.id && <div className="absolute top-0 left-0 w-full h-[1px] bg-blue-400"></div>}
                        </div>
                    ))}
                </div>

                {/* Breadcrumbs */}
                <div className="h-6 bg-[#1e1e1e] flex items-center px-4 text-xs text-[#969696] gap-2 shadow-sm z-10">
                    <span>src</span>
                    <ChevronRight className="w-3 h-3" />
                    <span>portfolio</span>
                    <ChevronRight className="w-3 h-3" />
                    <span>{activeTab}</span>
                </div>

                {/* Code Window */}
                <div className="flex-1 overflow-y-auto relative flex">
                    {/* Line Numbers */}
                    <div className="w-12 pt-4 text-right pr-4 shrink-0 text-[#858585] font-mono text-sm select-none hidden md:block">
                        {Array.from({ length: 99 }).map((_, i) => (
                            <div key={i} className="h-6 leading-6">{i + 1}</div>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-4 md:p-4 font-mono text-sm md:text-[14px] leading-6 tab-content animate-in fade-in duration-300">
                        {renderEditorContent()}
                    </div>
                </div>

                {/* Status Bar */}
                <div className="h-6 bg-[#007acc] text-white text-[11px] flex items-center px-4 justify-between shrink-0 select-none z-20">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 cursor-pointer hover:bg-white/10 px-1 py-0.5 rounded"><GitBranch className="w-3 h-3" /> main*</div>
                        <div className="flex items-center gap-1 cursor-pointer hover:bg-white/10 px-1 py-0.5 rounded gap-2"><div className="flex items-center"><X className="w-3 h-3 rounded-full bg-none border border-white p-[1px] mr-1" /> 0</div> <div className="flex items-center"><span className="mr-1">⚠</span> 0</div></div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden md:inline cursor-pointer hover:bg-white/10 px-1 py-0.5 rounded">Ln 12, Col 44</span>
                        <span className="cursor-pointer hover:bg-white/10 px-1 py-0.5 rounded">UTF-8</span>
                        <span className="cursor-pointer hover:bg-white/10 px-1 py-0.5 rounded">
                            {activeTab.endsWith('js') ? 'JavaScript' : activeTab.endsWith('json') ? 'JSON' : activeTab.endsWith('css') ? 'CSS' : 'Markdown'}
                        </span>
                        <span className="cursor-pointer hover:bg-white/10 px-1 py-0.5 rounded"><Share2 className="w-3 h-3" /></span>
                    </div>
                </div>
            </main>
        </div>
    );
}
