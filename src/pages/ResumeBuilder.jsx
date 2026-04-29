import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import PersonalDetailsForm from '../components/forms/PersonalDetailsForm';
import SkillsEducationForm from '../components/forms/SkillsEducationForm';
import ExperienceForm from '../components/forms/ExperienceForm';
import ProjectsForm from '../components/forms/ProjectsForm';
import ResumePreview from '../components/resume/ResumePreview';
import { Download, Printer, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function ResumeBuilder() {
    const { userData } = usePortfolio();
    const [activeTab, setActiveTab] = useState('personal');

    const tabs = [
        { id: 'personal', label: 'Personal' },
        { id: 'skills', label: 'Skills/Edu' },
        { id: 'experience', label: 'Experience' },
        { id: 'projects', label: 'Projects' },
    ];

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
            {/* Editor Sidebar */}
            <div className="w-full md:w-[450px] lg:w-[500px] bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col fixed left-0 top-0 z-10 print:hidden shadow-xl">
                <div className="p-4 border-b border-gray-200 sticky top-0 bg-white z-20 flex justify-between items-center">
                    <Link to="/" className="text-gray-500 hover:text-gray-900 flex items-center text-sm font-medium">
                        <ArrowLeft className="w-4 h-4 mr-1" />
                        Back to Home
                    </Link>
                    <h2 className="text-lg font-bold text-gray-800">Resume Builder</h2>
                </div>

                <div className="p-4 flex-1">
                    {/* Tabs */}
                    <div className="flex space-x-1 rounded-lg bg-gray-100 p-1 mb-6">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={clsx(
                                    'w-full rounded-md py-2 text-xs font-medium leading-5',
                                    'ring-white ring-opacity-60 ring-offset-2 ring-offset-indigo-400 focus:outline-none focus:ring-2',
                                    activeTab === tab.id
                                        ? 'bg-white shadow text-indigo-700'
                                        : 'text-gray-600 hover:bg-white/[0.12] hover:text-indigo-500'
                                )}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {activeTab === 'personal' && <PersonalDetailsForm />}
                        {activeTab === 'skills' && <SkillsEducationForm />}
                        {activeTab === 'experience' && <ExperienceForm />}
                        {activeTab === 'projects' && <ProjectsForm />}
                    </motion.div>
                </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 ml-0 md:ml-[450px] lg:ml-[500px] min-h-screen p-8 print:p-0 print:ml-0 flex flex-col items-center">
                <div className="w-full max-w-[210mm] flex justify-between items-center mb-6 print:hidden">
                    <h3 className="text-gray-700 font-medium">Live Preview</h3>
                    <button
                        onClick={handlePrint}
                        className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-sm transition-colors font-medium text-sm"
                    >
                        <Printer className="w-4 h-4" />
                        <span>Print Resume</span>
                    </button>
                </div>

                <div className="print:w-full print:h-full">
                    <ResumePreview />
                </div>
            </div>
        </div>
    );
}
