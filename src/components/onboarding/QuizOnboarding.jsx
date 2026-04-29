import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Code2, Terminal, Trophy, Image, Briefcase, Share2, Rocket } from 'lucide-react';
import QuizSlide from './QuizSlide';
import clsx from 'clsx';

// Script Configuration
const SCRIPT = [
    // Identity
    {
        id: 'intro',
        type: 'text',
        field: 'fullName',
        icon: User,
        question: "Halt! Who goes there?",
        subtext: "What do the mortals call you? (Full Name)",
        placeholder: "e.g. Tony Stark",
        reaction: "A legendary name."
    },
    {
        id: 'title',
        type: 'text',
        field: 'title',
        icon: Code2,
        question: "What is your superhero identity?",
        subtext: "Your Job Title (e.g. 'Full Stack Wizard')",
        placeholder: "e.g. Senior React Developer",
        reaction: "Sounds powerful!"
    },
    {
        id: 'bio',
        type: 'textarea',
        field: 'about',
        icon: Terminal,
        question: "What's your origin story?",
        subtext: "Describe yourself in a tweet (Short Bio)",
        placeholder: "I turn coffee into code...",
        reaction: "Compelling stuff."
    },
    // Visuals
    {
        id: 'profilePhoto',
        type: 'photo',
        field: 'profileImage',
        icon: Image,
        question: "Show us the face behind the mask.",
        subtext: "Upload a profile photo (Optional)",
        reaction: "Looking sharp!"
    },
    // Skills
    {
        id: 'skills',
        type: 'tags',
        field: 'skills',
        icon: Trophy,
        question: "Inventory Check!",
        subtext: "What weapons (skills) do you carry?",
        placeholder: "React, Node.js...",
        reaction: "A heavy arsenal."
    },
    // Experience Loop
    {
        id: 'exp_start',
        type: 'form-experience',
        field: 'temp_experience', // Logic handled manually
        icon: Briefcase,
        question: "Where have you battled before?",
        subtext: "Tell us about your latest adventure (Experience).",
        reaction: "Noted."
    },
    {
        id: 'exp_decision',
        type: 'decision',
        icon: Briefcase,
        question: "Do you have another war story?",
        subtext: "Add another experience entry?",
    },
    // Project Loop
    {
        id: 'proj_start',
        type: 'form-project',
        field: 'temp_project',
        icon: Rocket,
        question: "What is your Greatest Feat?",
        subtext: "Tell us about a project you're proud of.",
        reaction: "Impressive."
    },
    {
        id: 'proj_photo',
        type: 'photo',
        field: 'temp_project_image',
        icon: Image,
        question: "Pics or it didn't happen!",
        subtext: "Upload a screenshot for this project (Optional)",
    },
    {
        id: 'proj_decision',
        type: 'decision',
        icon: Rocket,
        question: "Another Masterpiece?",
        subtext: "Add another project?",
    },
    // Contact / Socials
    {
        id: 'socials',
        type: 'text',
        field: 'links.linkedin',
        icon: Share2,
        question: "Where do you check for missions?",
        subtext: "Your LinkedIn Profile URL",
        placeholder: "https://linkedin.com/in/...",
        reaction: "Network secured."
    },
    {
        id: 'github',
        type: 'text',
        field: 'links.github', // Logic handled manually to map to nested
        icon: Share2,
        question: "Where do you stash your blueprints?",
        subtext: "Your GitHub Profile URL",
        placeholder: "https://github.com/...",
        reaction: "Access granted."
    }
];

const QuizOnboarding = ({ onComplete, onSkip }) => {
    const { userData, updateUserData, updateLink, addItem } = usePortfolio();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    // We use a local draft state for the current question to avoid partial commits
    const [draftValue, setDraftValue] = useState(null);
    const [tempEntry, setTempEntry] = useState({}); // For multi-step loops (like Project + Image)

    const script = SCRIPT;
    const currentQ = script[currentIndex];

    // Initialize draft with existing data if available
    useEffect(() => {
        if (!currentQ) return;

        // Complex logic to pre-fill if data exists (only for simple fields)
        // For loops, we usually start fresh or we could implement editing, but "Add" mode is safer.
        if (currentQ.type.startsWith('form') || currentQ.type === 'decision') {
            setDraftValue(currentQ.type.includes('project') ? { title: '', link: '', technologies: '', description: '' } : { company: '', role: '', duration: '', description: '' });
        } else if (currentQ.type === 'photo') {
            setDraftValue(null);
        } else if (currentQ.type === 'tags') {
            setDraftValue(userData.skills || []);
        } else if (currentQ.field.includes('.')) {
            const [p, c] = currentQ.field.split('.');
            setDraftValue(userData[p]?.[c] || '');
        } else {
            setDraftValue(userData[currentQ.field] || '');
        }
    }, [currentIndex, currentQ, userData]);

    const handleNext = (immediateValue) => {
        // Use immediate value if provided (for buttons), otherwise draft state
        const val = immediateValue !== undefined ? immediateValue : draftValue;

        // 1. Commit Data logic
        if (currentQ.id === 'intro' || currentQ.id === 'title' || currentQ.id === 'bio') {
            updateUserData(currentQ.field, val);
        } else if (currentQ.id === 'profilePhoto') {
            updateUserData('profileImage', val);
        } else if (currentQ.id === 'skills') {
            updateUserData('skills', val);
        } else if (currentQ.id === 'exp_start') {
            // Commit immediately
            addItem('experience', val);
        } else if (currentQ.id === 'proj_start') {
            // Save to temp, wait for photo
            setTempEntry(val);
        } else if (currentQ.id === 'proj_photo') {
            // Commit Project + Image
            addItem('projects', { ...tempEntry, image: val });
            setTempEntry({});
        } else if (currentQ.id === 'socials') {
            updateLink('linkedin', val);
        } else if (currentQ.id === 'github') {
            updateLink('github', val);
        }

        // 2. Navigation Logic
        let nextIndex = currentIndex + 1;

        if (currentQ.id === 'exp_decision') {
            // value is boolean (Yes=true)
            if (val === true) {
                // Loop back to exp_start
                nextIndex = script.findIndex(q => q.id === 'exp_start');
            }
            // else continue to next (proj_start)
        } else if (currentQ.id === 'proj_decision') {
            if (val === true) {
                nextIndex = script.findIndex(q => q.id === 'proj_start');
            }
        }

        if (nextIndex >= script.length) {
            finish();
        } else {
            setDraftValue(null); // Clear draft to prevent flicker/stale data on next slide
            setCurrentIndex(nextIndex);
        }
    };

    const finish = () => {
        setIsExiting(true);
        setTimeout(onComplete, 500);
    }

    // Progress
    const progress = ((currentIndex + 1) / script.length) * 100;

    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center max-w-4xl mx-auto px-4 relative">
            <div className="w-full max-w-2xl mb-8">
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
                        animate={{ width: `${progress}% ` }}
                    />
                </div>
            </div>

            <AnimatePresence mode="wait">
                {!isExiting && (
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="w-full bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
                    >
                        <div className="p-8 md:p-12 text-center">
                            <div className="mx-auto w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                                <currentQ.icon size={40} strokeWidth={1.5} />
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2 tracking-tight">
                                {currentQ.question}
                            </h2>
                            <p className="text-slate-500 text-lg mb-10 font-medium">
                                {currentQ.subtext}
                            </p>

                            <QuizSlide
                                question={currentQ}
                                value={draftValue}
                                onChange={setDraftValue}
                                onNext={handleNext}
                                onSkip={() => handleNext()} // Skip acts as Next with empty/null
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button onClick={onSkip} className="mt-12 text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">
                Skip to Editor
            </button>
        </div>
    );
};

export default QuizOnboarding;
