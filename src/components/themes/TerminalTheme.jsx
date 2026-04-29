import React, { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function TerminalTheme() {
    const { userData } = usePortfolio();
    const [history, setHistory] = useState([]);
    const bottomRef = useRef(null);

    // Boot sequence commands
    const bootSequence = [
        { cmd: 'init --verbose', output: 'Initializing system core...' },
        { cmd: 'verify_user', output: `Identity confirmed: ${userData.fullName}` },
        { cmd: 'mount ./skills', output: 'Mounting skill volumes...' },
        { cmd: 'fetch_projects -all', output: `Found ${userData.projects?.length || 0} projects in repo.` },
        { cmd: 'cat ./profile.json', output: 'Rendering user profile...' }
    ];

    useEffect(() => {
        let timer;
        let index = 0;

        const runBoot = () => {
            if (index < bootSequence.length) {
                const item = bootSequence[index];
                setHistory(prev => [...prev, { type: 'input', content: item.cmd }]);

                setTimeout(() => {
                    setHistory(prev => [...prev, { type: 'output', content: item.output }]);
                    index++;
                    runBoot();
                }, 400); // Delay between input and output
            }
        };

        // Start boot after a short delay
        timer = setTimeout(runBoot, 500);
        return () => clearTimeout(timer);
    }, []);

    // Scroll to bottom on new log
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const TypingCursor = () => (
        <span className="inline-block w-2.5 h-5 bg-[#33ff00] animate-pulse ml-1 align-middle"></span>
    );

    return (
        <div className="min-h-screen bg-[#0d0d0d] text-[#33ff00] font-mono p-4 md:p-10 text-sm md:text-base overflow-x-hidden selection:bg-[#33ff00] selection:text-black">
            {/* CRT Screen Scanline */}
            <div className="fixed inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

            <div className="max-w-5xl mx-auto border-2 border-[#33ff00] p-6 md:p-12 min-h-[90vh] relative shadow-[0_0_20px_rgba(51,255,0,0.2)]">

                {/* Header Info */}
                <div className="flex justify-between border-b border-[#33ff00] pb-2 mb-8 opacity-70">
                    <span>USER: {userData.fullName.toUpperCase().replace(' ', '_')}</span>
                    <span>SESSION: {Date.now().toString(16).toUpperCase()}</span>
                </div>

                {/* Simulated Terminal History */}
                <div className="space-y-2 mb-12">
                    {history.map((line, i) => (
                        <div key={i} className={line.type === 'input' ? 'mt-4' : ''}>
                            {line.type === 'input' && (
                                <div className="flex gap-2">
                                    <span className="text-white font-bold">{'>'}</span>
                                    <span className="text-white">{line.content}</span>
                                </div>
                            )}
                            {line.type === 'output' && (
                                <div className="text-[#33ff00] opacity-80 pl-4">
                                    {line.content}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Main Content (Revealed after boot) */}
                {history.length >= bootSequence.length && (
                    <div className="animate-in fade-in duration-1000">
                        {/* ASCII Profile Box */}
                        <div className="flex flex-col md:flex-row gap-12 mb-16">
                            {userData.profileImage && (
                                <div className="shrink-0 border-2 border-[#33ff00] p-1 w-48 h-48 relative">
                                    <img src={userData.profileImage} alt="profile" className="w-full h-full object-cover grayscale contrast-125 brightness-75 sepia-[1] hue-rotate-[60deg]" />
                                    <div className="absolute -bottom-6 left-0 text-xs">IMG_SIZE: 192x192</div>
                                </div>
                            )}
                            <div>
                                <h1 className="text-4xl md:text-6xl font-black uppercase mb-4 text-white drop-shadow-[2px_2px_0_rgba(51,255,0,0.5)]">
                                    {userData.fullName}
                                </h1>
                                <p className="text-lg max-w-2xl border-l-4 border-[#33ff00] pl-4 py-1 leading-relaxed">
                                    {userData.about}
                                </p>
                            </div>
                        </div>

                        {/* Data Sections */}
                        <div className="grid gap-16">

                            {/* Skills Table */}
                            <section>
                                <h2 className="text-xl bg-[#33ff00] text-black inline-block px-4 py-1 font-bold mb-6">
                                    ./SKILLS_MATRIX
                                </h2>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                    {userData.skills.map((skill, i) => (
                                        <div key={i} className="border border-[#1a7f00] p-2 hover:bg-[#33ff00] hover:text-black transition-colors cursor-crosshair">
                                            [0x0{i}] {skill}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Projects Database */}
                            <section>
                                <h2 className="text-xl bg-[#33ff00] text-black inline-block px-4 py-1 font-bold mb-6">
                                    ./PROJECT_REPO
                                </h2>
                                <div className="space-y-8">
                                    {userData.projects.map((proj, i) => (
                                        <div key={i} className="group relative border border-[#1a7f00] p-6 hover:border-[#33ff00]">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-bold text-white group-hover:underline decoration-[#33ff00] underline-offset-4">{proj.title}</h3>
                                                {proj.link && <a href={proj.link} target="_blank" className="text-xs uppercase hover:bg-[#33ff00] hover:text-black px-2 py-1 border border-[#33ff00]">Execute_Link</a>}
                                            </div>
                                            <p className="opacity-80 mb-4 max-w-3xl">{proj.description}</p>
                                            <div className="text-xs text-[#1a7f00] group-hover:text-[#33ff00]">
                                                DEPENDENCIES: [{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}]
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Experience Log */}
                            <section>
                                <h2 className="text-xl bg-[#33ff00] text-black inline-block px-4 py-1 font-bold mb-6">
                                    ./WORK_HISTORY.LOG
                                </h2>
                                <div className="ml-1 border-l-2 border-dotted border-[#1a7f00] pl-8 space-y-12">
                                    {userData.experience.map((exp, i) => (
                                        <div key={i} className="relative">
                                            <span className="absolute -left-[37px] top-1 w-4 h-4 bg-black border-2 border-[#1a7f00]"></span>
                                            <div className="mb-1">
                                                <span className="font-bold text-lg text-white">{exp.role}</span>
                                                <span className="mx-2 text-[#1a7f00]">::</span>
                                                <span className="uppercase">{exp.company}</span>
                                            </div>
                                            <div className="text-xs opacity-60 mb-2">TIMESTAMP: {exp.startDate} - {exp.endDate || 'Running...'}</div>
                                            <p className="opacity-80 max-w-2xl">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Communication Port */}
                            <section>
                                <h2 className="text-xl bg-[#33ff00] text-black inline-block px-4 py-1 font-bold mb-6">
                                    ./COMMS
                                </h2>
                                <div className="border border-[#33ff00] p-6 max-w-md">
                                    <p className="mb-4 text-white">ESTABLISH CONNECTION:</p>
                                    <ul className="space-y-2">
                                        <li>EMAIL: <a href={`mailto:${userData.email}`} className="hover:bg-[#33ff00] hover:text-black">{userData.email}</a></li>
                                        {userData.links.github && <li>GITHUB: <a href={userData.links.github} className="hover:bg-[#33ff00] hover:text-black">/god_mode</a></li>}
                                        {userData.links.linkedin && <li>LINKEDIN: <a href={userData.links.linkedin} className="hover:bg-[#33ff00] hover:text-black">/network</a></li>}
                                    </ul>
                                </div>
                            </section>

                        </div>

                        {/* Interactive Cursor at bottom */}
                        <div className="mt-16 flex gap-2" ref={bottomRef}>
                            <span className="text-white font-bold">{'>'}</span>
                            <span>_</span>
                            <TypingCursor />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
