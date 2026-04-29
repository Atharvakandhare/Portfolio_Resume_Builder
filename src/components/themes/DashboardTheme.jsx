import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import {
    LayoutDashboard,
    Folder,
    User,
    Settings,
    Bell,
    Search,
    LogOut,
    CheckCircle2,
    TrendingUp,
    MoreHorizontal
} from 'lucide-react';

export default function DashboardTheme() {
    const { userData } = usePortfolio();

    const StatCard = ({ title, value, sub, color }) => (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
                    <TrendingUp size={20} className={color.replace('bg-', 'text-').replace('-500', '-600')} />
                </div>
                <MoreHorizontal className="text-slate-300" />
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
            <div className="text-2xl font-bold text-slate-800">{value}</div>
            <div className="text-xs text-green-500 mt-2 font-medium">{sub}</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 font-sans flex text-slate-600">

            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <div className="text-lg font-bold text-white flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">D</div>
                        DevDash
                    </div>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-4 px-2">Main</div>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 bg-blue-600/10 text-blue-500 rounded-lg"><LayoutDashboard size={18} /> Overview</a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg transition-colors"><Folder size={18} /> Projects</a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg transition-colors"><User size={18} /> Profile</a>
                    <div className="text-xs uppercase tracking-wider font-bold text-slate-500 mt-8 mb-4 px-2">Settings</div>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg transition-colors"><Settings size={18} /> Configuration</a>
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 px-3 py-2">
                        <LogOut size={18} /> Logout
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">

                {/* Topbar */}
                <header className="h-16 bg-white border-b border-slate-200 flex justify-between items-center px-6">
                    <div className="flex items-center bg-slate-100 rounded-full px-4 py-2 w-96">
                        <Search className="text-slate-400 w-4 h-4 mr-2" />
                        <span className="text-sm text-slate-400">Search projects, logs, or metrics...</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Bell className="w-5 h-5 text-slate-400" />
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-bold text-slate-700">{userData.fullName}</div>
                                <div className="text-xs text-slate-500">Admin</div>
                            </div>
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold border-2 border-white shadow-sm">
                                {userData.profileImage ? <img src={userData.profileImage} className="w-full h-full rounded-full object-cover" /> : userData.fullName[0]}
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 md:p-10">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-2xl font-bold text-slate-800 mb-2">Dashboard Overview</h1>
                        <p className="text-slate-500">Welcome back, here's what's happening today.</p>
                    </motion.div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                        {[
                            { title: "Total Projects", value: userData.projects.length, sub: "+2 this month", color: "bg-blue-500" },
                            { title: "Years Exp", value: "5+", sub: "Senior Level", color: "bg-purple-500" },
                            { title: "Skills", value: userData.skills.length, sub: "Expanding stack", color: "bg-emerald-500" },
                            { title: "Profile Views", value: "1,204", sub: "+12% vs last week", color: "bg-orange-500" }
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <StatCard {...stat} />
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Left Col: Projects Table */}
                        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="font-bold text-slate-800">Recent Projects</h3>
                                <button className="text-sm text-blue-600 font-medium">View All</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-xs uppercase text-slate-400 font-semibold">
                                        <tr>
                                            <th className="px-6 py-4">Project Name</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4">Tech Stack</th>
                                            <th className="px-6 py-4">Link</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-sm">
                                        {userData.projects.map(proj => (
                                            <tr key={proj.id} className="hover:bg-slate-50/50">
                                                <td className="px-6 py-4 font-medium text-slate-700">{proj.title}</td>
                                                <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Completed</span></td>
                                                <td className="px-6 py-4 text-slate-500">{(Array.isArray(proj.technologies) ? proj.technologies.join(', ') : (proj.technologies || '')).substring(0, 20)}...</td>
                                                <td className="px-6 py-4">
                                                    {proj.link && <a href={proj.link} className="text-blue-600 hover:underline">Launch</a>}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right Col: Skills & Experience */}
                        <div className="space-y-8">

                            {/* Skills Chart (Simulated) */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                                <h3 className="font-bold text-slate-800 mb-6">Skill Proficiency</h3>
                                <div className="space-y-4">
                                    {userData.skills.slice(0, 5).map((skill, i) => (
                                        <div key={skill}>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="font-medium text-slate-700">{skill}</span>
                                                <span className="text-slate-400">{90 - (i * 5)}%</span>
                                            </div>
                                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.max(10, 90 - (i * 5))}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Job History */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                                <h3 className="font-bold text-slate-800 mb-6">Experience Log</h3>
                                <div className="space-y-6">
                                    {userData.experience.slice(0, 3).map((exp, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="mt-1">
                                                <CheckCircle2 className="w-5 h-5 text-blue-500" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-800">{exp.role}</div>
                                                <div className="text-xs text-slate-500 mb-1">{exp.company}</div>
                                                <div className="text-xs text-slate-400">{exp.duration}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>



                            {/* Education Log */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                                <h3 className="font-bold text-slate-800 mb-6">Education</h3>
                                <div className="space-y-6">
                                    {userData.education.map((edu, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="mt-1">
                                                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-800">{edu.institution}</div>
                                                <div className="text-xs text-slate-500 mb-1">{edu.degree}</div>
                                                <div className="text-xs text-slate-400">{edu.startDate} - {edu.endDate || 'Present'}</div>
                                                {edu.score && <div className="text-xs text-green-600 font-bold mt-1">GPA/Score: {edu.score}</div>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </main >

        </div >
    );
}
