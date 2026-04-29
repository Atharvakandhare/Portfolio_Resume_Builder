import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Briefcase, GraduationCap, Code as CodeIcon, Calendar, User } from 'lucide-react';
import clsx from 'clsx';

export default function TimelineTheme() {
    const { userData } = usePortfolio();

    const TimelineItem = ({ children, side, icon: Icon, date }) => {
        const isLeft = side === 'left';
        return (
            <div className={clsx("flex md:justify-between md:flex-row w-full mb-12", isLeft ? "md:flex-row-reverse" : "")}>
                {/* Content */}
                <div className="w-5/12 hidden md:block"></div>

                {/* Center Line & Node */}
                <div className="w-2/12 flex justify-center relative">
                    {/* Line is drawn by parent container logic or absolute here. Let's rely on parent's line. */}
                    <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white z-10 border-4 border-white shadow-lg">
                        <Icon className="w-5 h-5" />
                    </div>
                </div>

                {/* Card */}
                <motion.div
                    initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className={clsx("w-full md:w-5/12 bg-white p-6 rounded-lg shadow-lg border border-gray-100 relative ml-12 md:ml-0", isLeft ? "md:text-right" : "text-left")}
                >
                    {/* Mobile: The structure is flattened, need adjusting classes for mobile. 
                        For simplicity, on mobile we stack everything. */}
                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full mb-3">
                        {date}
                    </span>
                    {children}
                </motion.div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 py-20 font-sans text-gray-700 overflow-x-hidden">

            <header className="text-center mb-24 px-4">
                {userData.profileImage && (
                    <img src={userData.profileImage} className="w-32 h-32 rounded-full mx-auto mb-6 shadow-xl border-4 border-white object-cover" />
                )}
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{userData.fullName}</h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">{userData.about}</p>
            </header>

            <div className="max-w-5xl mx-auto px-4 relative">

                {/* The Central Line - Left on mobile, Center on Desktop */}
                <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform -translate-x-1/2 block"></div>

                {/* Experience Nodes */}
                {userData.experience.map((exp, i) => (
                    <TimelineItem
                        key={exp.id}
                        side={i % 2 === 0 ? 'left' : 'right'}
                        icon={Briefcase}
                        date={exp.duration}
                    >
                        <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                        <h4 className="text-lg text-indigo-600 mb-2">{exp.company}</h4>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {exp.description}
                        </p>
                    </TimelineItem>
                ))}

                {/* Projects Nodes (Grouped or Individual) */}
                {userData.projects.map((proj, i) => (
                    <TimelineItem
                        key={proj.id}
                        side={(i + userData.experience.length) % 2 === 0 ? 'left' : 'right'}
                        icon={CodeIcon}
                        date="Project"
                    >
                        <h3 className="text-xl font-bold text-gray-900">{proj.title}</h3>
                        <p className="text-gray-600 mb-3">{proj.description}</p>
                        <div className={clsx("flex flex-wrap gap-2", (i + userData.experience.length) % 2 === 0 && "md:justify-end")}>
                            {(Array.isArray(proj.technologies) ? proj.technologies : (proj.technologies || '').split(',')).map((tech, t) => (
                                <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{tech.trim()}</span>
                            ))}
                        </div>
                    </TimelineItem>
                ))}

                {/* Education Nodes */}
                {userData.education.map((edu, i) => (
                    <TimelineItem
                        key={edu.id}
                        side="right" // Just force right or alternate
                        icon={GraduationCap}
                        date={edu.year}
                    >
                        <h3 className="font-bold text-gray-900">{edu.institution}</h3>
                        <p>{edu.degree}</p>
                        <p className="text-sm text-gray-500 mt-1">{edu.startDate} - {edu.endDate || 'Present'}</p>
                        {edu.score && <span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Score: {edu.score}</span>}
                    </TimelineItem>
                ))}

            </div>

            <div className="text-center mt-20">
                <p className="text-gray-400 text-sm">End of Timeline</p>
            </div>

        </div>
    );
}
