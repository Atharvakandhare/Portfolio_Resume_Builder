import { usePortfolio } from '../../context/PortfolioContext';

export default function OldSchoolTheme() {
    const { userData } = usePortfolio();

    return (
        <div className="min-h-screen bg-black text-green-500 font-mono p-4 selection:bg-green-900 selection:text-white">
            <div className="max-w-4xl mx-auto border-2 border-green-800 p-6 shadow-[0_0_20px_rgba(0,255,0,0.2)]">

                {/* Terminal Header */}
                <div className="border-b border-green-800 pb-4 mb-8 flex items-center justify-between">
                    <div className="uppercase text-xs tracking-widest text-green-700">System: {userData.fullName || 'User'}</div>
                    <div className="animate-pulse">●</div>
                </div>

                {/* Intro */}
                <section className="mb-12">
                    <h1 className="text-xl md:text-3xl mb-4 text-green-400 font-bold glitch-effect">
                        &gt; HELLO_WORLD<span className="animate-blink">_</span>
                    </h1>
                    <div className="pl-4 border-l-2 border-green-900 space-y-2 text-green-300/80">
                        <p>&gt; Accessing profile data...</p>
                        <p>&gt; Name: {userData.fullName}</p>
                        <p>&gt; Role: Developer</p>
                        <p>&gt; Status: Online</p>
                        <p className="pt-4 text-green-100">&quot;{userData.about}&quot;</p>
                    </div>
                </section>

                {/* Navigation / Links as Command List */}
                <section className="mb-12">
                    <h2 className="text-lg bg-green-900 text-black px-2 inline-block mb-4">LINKS</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {userData.links.github && <a href={userData.links.github} className="text-green-500 hover:bg-green-900 hover:text-white p-2 border border-green-900 block">[ GITHUB ]</a>}
                        {userData.links.linkedin && <a href={userData.links.linkedin} className="text-green-500 hover:bg-green-900 hover:text-white p-2 border border-green-900 block">[ LINKEDIN ]</a>}
                        <a href={`mailto:${userData.email}`} className="text-green-500 hover:bg-green-900 hover:text-white p-2 border border-green-900 block">[ EMAIL_ME ]</a>
                    </div>
                </section>

                {/* Education Log */}
                {userData.education.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-lg bg-green-900 text-black px-2 inline-block mb-4">EDUCATION_LOG</h2>
                        <div className="space-y-4">
                            {userData.education.map((edu, i) => (
                                <div key={edu.id} className="border-l border-green-900 pl-4 py-1">
                                    <div className="flex flex-col md:flex-row md:items-baseline gap-2">
                                        <span className="text-green-300 font-bold">{edu.institution}</span>
                                        <span className="text-xs text-green-700">[{edu.startDate} - {edu.endDate || 'PRESENT'}]</span>
                                    </div>
                                    <div className="text-green-600 text-sm">{edu.degree}</div>
                                    {edu.score && <div className="text-green-500 text-xs mt-1">&gt; GRADE: {edu.score}</div>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects Table Look */}
                {userData.projects.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-lg bg-green-900 text-black px-2 inline-block mb-4">PROJECT_LOG</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-green-800 text-green-700">
                                        <th className="p-2">ID</th>
                                        <th className="p-2">PROJECT</th>
                                        <th className="p-2">STACK</th>
                                        <th className="p-2">ACTION</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {userData.projects.map((proj, i) => (
                                        <tr key={proj.id} className="border-b border-green-900/30 hover:bg-green-900/20 transition-colors">
                                            <td className="p-2 text-green-700">0x{i}</td>
                                            <td className="p-2 text-green-300">{proj.title}</td>
                                            <td className="p-2 text-xs text-green-600">{Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies}</td>
                                            <td className="p-2">
                                                {proj.link ? <a href={proj.link} target="_blank" className="hover:underline">[EXEC]</a> : <span className="text-green-900">[NULL]</span>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {/* Footer */}
                <footer className="text-center text-green-800 text-xs mt-20">
                    -- END OF FILE --
                </footer>

            </div>
            <style jsx>{`
        .animate-blink { animation: blink 1s step-end infinite; }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
        </div>
    );
}
