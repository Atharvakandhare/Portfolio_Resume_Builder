import { createContext, useState, useContext, useEffect } from 'react';

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
    const initialUserData = {
        fullName: '',
        title: '', // Job Title
        email: '',
        phone: '',
        about: '',
        links: {
            github: '',
            linkedin: '',
            instagram: '', // Optional
            facebook: '',  // Optional
        },
        education: [ // { id: 1, institution: '', degree: '', startDate: '', endDate: '', score: '' }
            { id: 1, institution: 'University of Technology', degree: 'B.S. Computer Science', startDate: '2020-09', endDate: '2024-05', score: '3.8 GPA' }
        ],
        skills: ['React', 'Node.js', 'Tailwind CSS'], // ['React', 'Node.js']
        projects: [{ // { id: 1, title: '', description: '', link: '', technologies: [], image: null }
            id: 1,
            title: 'My Portfolio',
            description: 'A personal portfolio website built with React and Tailwind CSS.',
            link: 'https://github.com/yourusername/my-portfolio',
            technologies: ['React', 'Tailwind CSS'],
            image: null
        }],
        experience: [], // { id: 1, company: '', role: '', startDate: '', endDate: '', current: false, description: '' }
        profileImage: null, // Base64 string
        seo: {
            title: 'My Portfolio',
            description: 'Welcome to my professional portfolio',
            image: null // URL or Base64
        }
    };

    const [userData, setUserData] = useState(initialUserData);
    const [projectType, setProjectType] = useState('portfolio'); // 'portfolio' | 'resume'


    // Color palette options with Gradients
    const colorSchemes = {
        blue: {
            name: 'Ocean Blue',
            primary: 'bg-gradient-to-r from-blue-600 to-cyan-500',
            text: 'text-blue-600',
            accent: 'border-blue-500',
            hover: 'hover:from-blue-700 hover:to-cyan-600'
        },
        emerald: {
            name: 'Forest Emerald',
            primary: 'bg-gradient-to-r from-emerald-600 to-teal-500',
            text: 'text-emerald-600',
            accent: 'border-emerald-500',
            hover: 'hover:from-emerald-700 hover:to-teal-600'
        },
        purple: {
            name: 'Royal Purple',
            primary: 'bg-gradient-to-r from-purple-600 to-indigo-500',
            text: 'text-purple-600',
            accent: 'border-purple-500',
            hover: 'hover:from-purple-700 hover:to-indigo-600'
        },
        rose: {
            name: 'Sunset Rose',
            primary: 'bg-gradient-to-r from-rose-600 to-orange-500',
            text: 'text-rose-600',
            accent: 'border-rose-500',
            hover: 'hover:from-rose-700 hover:to-orange-600'
        },
        teal: {
            name: 'Tropical Teal',
            primary: 'bg-gradient-to-r from-teal-600 to-green-500',
            text: 'text-teal-600',
            accent: 'border-teal-500',
            hover: 'hover:from-teal-700 hover:to-green-600'
        },
        orange: {
            name: 'Citrus Orange',
            primary: 'bg-gradient-to-r from-orange-600 to-amber-500',
            text: 'text-orange-600',
            accent: 'border-orange-500',
            hover: 'hover:from-orange-700 hover:to-amber-600'
        },
        cyan: {
            name: 'Electric Cyan',
            primary: 'bg-gradient-to-r from-cyan-600 to-blue-500',
            text: 'text-cyan-600',
            accent: 'border-cyan-500',
            hover: 'hover:from-cyan-700 hover:to-blue-600'
        },
        amber: {
            name: 'Warm Amber',
            primary: 'bg-gradient-to-r from-amber-600 to-orange-500',
            text: 'text-amber-600',
            accent: 'border-amber-500',
            hover: 'hover:from-amber-700 hover:to-orange-600'
        }
    };

    const [theme, setTheme] = useState('modern');
    const [selectedColor, setSelectedColor] = useState('blue');
    const [customThemeConfig, setCustomThemeConfig] = useState({
        layout: 'modern',
        font: 'sans',
        borderRadius: 'rounded-2xl',
        shadow: 'shadow-xl',
        density: 'comfortable',
    });

    // Persistence: Load from localStorage on mount
    useState(() => {
        // We do NOT automatically load data here if we want to support "New Session" explicitly via Selection.
        // However, we might want to preserve state on refresh.
        // Strategy: Only load if there is data AND we are not explicitly resetting (which happens via UI).
        const savedData = localStorage.getItem('portfolioData');
        const savedTheme = localStorage.getItem('portfolioTheme');
        const savedColor = localStorage.getItem('portfolioColor');
        const savedConfig = localStorage.getItem('portfolioConfig');
        const savedProjectType = localStorage.getItem('portfolioProjectType');

        if (savedData) setUserData(JSON.parse(savedData));
        if (savedTheme) setTheme(savedTheme);
        if (savedColor) setSelectedColor(savedColor);
        if (savedConfig) setCustomThemeConfig(JSON.parse(savedConfig));
        if (savedProjectType) setProjectType(savedProjectType);
    }, []);

    // Persistence: Save to localStorage on change
    useEffect(() => {
        const timer = setTimeout(() => {
            localStorage.setItem('portfolioData', JSON.stringify(userData));
            localStorage.setItem('portfolioTheme', theme);
            localStorage.setItem('portfolioColor', selectedColor);
            localStorage.setItem('portfolioConfig', JSON.stringify(customThemeConfig));
            localStorage.setItem('portfolioProjectType', projectType);
        }, 500); // Debounce to avoid excessive writes
        return () => clearTimeout(timer);
    }, [userData, theme, selectedColor, customThemeConfig, projectType]);

    const resetData = () => {
        setUserData(initialUserData);
        setTheme('modern');
        setSelectedColor('blue');
        // Clear localStorage
        localStorage.removeItem('portfolioData');
        localStorage.removeItem('portfolioTheme');
        localStorage.removeItem('portfolioColor');
        localStorage.removeItem('portfolioConfig');
        localStorage.removeItem('portfolioProjectType');
    };

    const updateUserData = (field, value) => {
        setUserData((prev) => ({ ...prev, [field]: value }));
    };

    // Helper Actions
    const updateLink = (key, val) => {
        setUserData(prev => ({ ...prev, links: { ...prev.links, [key]: val } }));
    };

    const addItem = (field, initial) => {
        setUserData(prev => ({ ...prev, [field]: [...prev[field], { ...initial, id: Date.now() }] }));
    };

    const updateItem = (field, id, key, val) => {
        setUserData(prev => ({
            ...prev,
            [field]: prev[field].map(item => item.id === id ? { ...item, [key]: val } : item)
        }));
    };

    const removeItem = (field, id) => {
        setUserData(prev => ({ ...prev, [field]: prev[field].filter(item => item.id !== id) }));
    };

    const addSkill = (skillName = '') => {
        setUserData(prev => ({ ...prev, skills: [...prev.skills, skillName] }));
    };

    const updateSkill = (idx, val) => {
        setUserData(prev => {
            const newSkills = [...prev.skills];
            newSkills[idx] = val;
            return { ...prev, skills: newSkills };
        });
    };

    const removeSkill = (idx) => {
        setUserData(prev => ({ ...prev, skills: prev.skills.filter((_, i) => i !== idx) }));
    };

    return (
        <PortfolioContext.Provider
            value={{
                userData: {
                    ...userData,
                    skills: Array.isArray(userData.skills) ? userData.skills : [],
                    education: Array.isArray(userData.education) ? userData.education : [],
                    projects: Array.isArray(userData.projects) ? userData.projects : [],
                    experience: Array.isArray(userData.experience) ? userData.experience : [],
                },
                setUserData,
                updateUserData,
                theme,
                setTheme,
                colorSchemes,
                selectedColor,
                setSelectedColor,
                currentColor: colorSchemes[selectedColor] || colorSchemes.blue,
                customThemeConfig,
                setCustomThemeConfig,
                projectType,
                setProjectType,
                resetData,
                // Actions
                updateLink,
                addItem,
                updateItem,
                removeItem,
                addSkill,
                updateSkill,
                removeSkill,
                importGithubData: (data) => {
                    setUserData(prev => ({
                        ...prev,
                        fullName: data.name || prev.fullName,
                        about: data.bio || prev.about,
                        links: {
                            ...prev.links,
                            github: data.html_url || prev.links.github,
                            linkedin: data.blog || prev.links.linkedin,
                        },
                        profileImage: data.avatar_url || prev.profileImage,
                        projects: data.repos ? data.repos.map((repo, index) => ({
                            id: Date.now() + index,
                            title: repo.name,
                            description: repo.description,
                            link: repo.html_url,
                            technologies: [repo.language].filter(Boolean)
                        })) : prev.projects
                    }));
                }
            }}
        >
            {children}
        </PortfolioContext.Provider>
    );
};

export const usePortfolio = () => useContext(PortfolioContext);
