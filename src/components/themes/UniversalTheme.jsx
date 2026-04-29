import React, { useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { motion, AnimatePresence } from 'framer-motion';

// Icons
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Briefcase, GraduationCap, User, ArrowUpRight } from 'lucide-react';

const UniversalTheme = () => {
    const { userData, customThemeConfig } = usePortfolio();

    // Default Configuration
    const defaultConfig = {
        colors: {
            background: '#ffffff',
            surface: '#f3f4f6',
            primary: '#3b82f6',
            textPrimary: '#111827',
            textSecondary: '#4b5563',
            accentGradient: 'from-blue-500 to-cyan-500'
        },
        typography: {
            fontFamily: 'Inter',
            headingStyle: 'normal',
            scale: 'normal'
        },
        style: {
            borderRadius: 'rounded-xl',
            glassmorphism: false,
            borderStyle: 'clean',
            shadow: 'soft'
        },
        layout: {
            headerStyle: 'left',
            gridStyle: 'standard',
            sectionOrder: ['about', 'skills', 'experience', 'projects', 'education']
        }
    };

    const config = customThemeConfig.isAiGenerated ? { ...defaultConfig, ...customThemeConfig } : defaultConfig;
    const { colors, typography, style, layout } = config;

    // --- Dynamic Font Loading ---
    useEffect(() => {
        if (typography.fontFamily) {
            const link = document.createElement('link');
            link.href = `https://fonts.googleapis.com/css2?family=${typography.fontFamily.replace(/ /g, '+')}:wght@300;400;600;700;800&display=swap`;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
            return () => document.head.removeChild(link);
        }
    }, [typography.fontFamily]);

    // --- Derived Styles ---
    const containerStyle = {
        background: colors.background, // Helper for gradients
        color: colors.textPrimary,
        fontFamily: `"${typography.fontFamily}", sans-serif`,
        minHeight: '100vh',
    };

    const isGlass = style.glassmorphism;
    const borderClass = style.borderStyle === 'brutalist' ? 'border-2 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]'
        : style.borderStyle === 'neomorphism' ? ''
            : isGlass ? 'border border-white/20'
                : style.borderStyle === 'clean' ? 'border border-gray-100 dark:border-white/5'
                    : '';

    const cardStyle = {
        backgroundColor: isGlass ? (colors.surface.includes('rgba') ? colors.surface : colors.surface + '80') : colors.surface,
        borderColor: style.borderStyle === 'custom' ? colors.surfaceBorder : undefined,
        backdropFilter: isGlass ? 'blur(12px)' : 'none',
        boxShadow: style.shadow === 'glow' ? `0 0 20px ${colors.primary}40`
            : style.shadow === 'hard' ? '8px 8px 0px 0px rgba(0,0,0,0.2)'
                : style.shadow === 'soft' ? '0 10px 30px -10px rgba(0,0,0,0.1)'
                    : 'none'
    };

    const primaryText = { color: colors.primary };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
    };

    // --- Components ---

    const Header = () => {
        const isCentered = layout.headerStyle === 'centered';
        const isFloat = layout.headerStyle === 'float';

        return (
            <motion.header
                variants={itemVariants}
                className={`mb-16 ${isCentered ? 'text-center' : ''} ${isFloat ? 'sticky top-6 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/10' : ''}`}
            >
                <h1
                    className={`font-bold mb-2 ${typography.scale === 'massive' ? 'text-6xl md:text-8xl' : typography.scale === 'large' ? 'text-5xl md:text-7xl' : 'text-4xl md:text-6xl'} ${typography.headingStyle === 'uppercase' ? 'uppercase tracking-tighter' : ''}`}
                    style={primaryText}
                >
                    {userData.fullName}
                </h1>
                <p className="text-xl md:text-2xl opacity-80 font-light tracking-wide mb-6">{userData.title}</p>

                <div className={`flex flex-wrap ${isCentered ? 'justify-center' : ''} gap-4`}>
                    {[
                        { icon: Mail, label: userData.email, href: `mailto:${userData.email}` },
                        { icon: Github, label: "GitHub", href: userData.links.github },
                        { icon: Linkedin, label: "LinkedIn", href: userData.links.linkedin }
                    ].map((link, i) => link.href && (
                        <a
                            key={i}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className={`flex items-center gap-2 px-4 py-2 ${style.borderRadius} transition-all hover:opacity-80 hover:-translate-y-1`}
                            style={{ backgroundColor: colors.primary + '15', color: colors.primary }}
                        >
                            <link.icon size={18} /> <span className="font-medium">{link.label}</span>
                        </a>
                    ))}
                </div>
            </motion.header>
        );
    };

    const SectionTitle = ({ children, icon: Icon }) => (
        <div className="flex items-center gap-3 mb-8">
            <h2 className={`text-3xl font-bold ${typography.headingStyle === 'uppercase' ? 'uppercase tracking-widest' : ''}`} style={primaryText}>
                {children}
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-current to-transparent opacity-20" style={{ color: colors.primary }}></div>
        </div>
    );

    const ProjectCard = ({ project }) => (
        <motion.div
            variants={itemVariants}
            className={`group flex flex-col h-full overflow-hidden ${style.borderRadius} ${borderClass} transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
            style={cardStyle}
        >
            {project.image && (
                <div className="h-56 overflow-hidden relative">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
            )}
            <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r" style={{ '--tw-gradient-from': colors.primary, '--tw-gradient-to': colors.secondary || colors.primary }}>
                        {project.title}
                    </h3>
                    {project.link && <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0" style={{ color: colors.primary }} />}
                </div>

                <p className="opacity-70 mb-6 flex-1 leading-relaxed">{project.description}</p>

                {Array.isArray(project.technologies) && (
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((t, i) => (
                            <span key={i} className="text-xs font-mono px-2 py-1 border border-current opacity-60 rounded-full" style={{ color: colors.textSecondary }}>
                                {t}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );

    const Renderer = () => (
        <div className={`grid gap-12 ${layout.headerStyle === 'sidebar' ? 'md:grid-cols-[350px_1fr]' : ''}`}>
            {layout.headerStyle === 'sidebar' && (
                <aside className="md:h-screen md:sticky md:top-0 md:flex md:flex-col md:justify-center">
                    <Header />
                </aside>
            )}

            <main className={`${layout.headerStyle === 'sidebar' ? 'pt-12' : ''} max-w-6xl mx-auto w-full`}>
                {layout.headerStyle !== 'sidebar' && <Header />}

                {layout.sectionOrder.map((section, idx) => {
                    if (section === 'projects' && userData.projects.length > 0) {
                        return (
                            <section key={section} className="mb-20">
                                <SectionTitle icon={ExternalLink}>Selected Work</SectionTitle>
                                <div className={`grid gap-8 ${layout.gridStyle === 'masonry' ? 'md:columns-2 lg:columns-3 space-y-8 block' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2'}`}>
                                    {userData.projects.map(p => (
                                        <div key={p.id} className={layout.gridStyle === 'masonry' ? 'break-inside-avoid mb-8' : ''}>
                                            <ProjectCard project={p} />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        );
                    }
                    if (section === 'experience' && userData.experience.length > 0) {
                        return (
                            <section key={section} className="mb-20">
                                <SectionTitle icon={Briefcase}>Experience</SectionTitle>
                                <div className="relative border-l-2 ml-3 md:ml-6 space-y-12" style={{ borderColor: colors.primary + '30' }}>
                                    {userData.experience.map((exp, i) => (
                                        <motion.div variants={itemVariants} key={exp.id} className="relative pl-8 md:pl-12">
                                            {/* Dot */}
                                            <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full border-4 border-current bg-white dark:bg-black" style={{ color: colors.primary }}></div>

                                            <div className={`p-6 ${style.borderRadius} ${borderClass}`} style={cardStyle}>
                                                <div className="flex flex-wrap justify-between items-baseline mb-2">
                                                    <h3 className="text-xl font-bold">{exp.role}</h3>
                                                    <span className="font-mono text-sm opacity-60">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                                                </div>
                                                <p className="text-lg font-medium mb-4" style={{ color: colors.primary }}>{exp.company}</p>
                                                <ul className="space-y-2 opacity-80 list-disc list-inside marker:text-current" style={{ color: colors.primary }}>
                                                    {exp.description.split('\n').map((line, k) => (
                                                        <li key={k}>{line.replace(/^•\s*/, '')}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>
                        );
                    }
                    if (section === 'about' && userData.about) {
                        return (
                            <section key={section} className="mb-20">
                                <motion.div variants={itemVariants} className={`p-8 md:p-12 ${style.borderRadius} ${borderClass} relative overflow-hidden`} style={cardStyle}>
                                    {/* Decorative Gradient Blob */}
                                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-current opacity-10 blur-[80px] rounded-full pointer-events-none" style={{ color: colors.primary }}></div>
                                    <h2 className="text-3xl font-bold mb-6 relative z-10">Hello.</h2>
                                    <p className="text-xl leading-relaxed opacity-90 relative z-10 font-light">{userData.about}</p>
                                </motion.div>
                            </section>
                        );
                    }
                    if (section === 'skills' && userData.skills.length > 0) {
                        return (
                            <section key={section} className="mb-20">
                                <SectionTitle icon={Code}>Expertise</SectionTitle>
                                <div className="flex flex-wrap gap-4">
                                    {userData.skills.map((skill, i) => (
                                        <motion.span
                                            variants={itemVariants}
                                            key={i}
                                            className={`px-6 py-3 text-sm font-bold tracking-wide uppercase ${style.borderRadius} border border-transparent hover:border-current transition-colors cursor-default`}
                                            style={{ backgroundColor: colors.surface, color: colors.textPrimary }}
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </section>
                        );
                    }
                    return null;
                })}
            </main>
        </div>
    );

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            style={containerStyle}
            className="min-h-screen p-6 md:p-12 lg:p-20 overflow-x-hidden selection:bg-pink-500 selection:text-white"
        >
            <Renderer />
        </motion.div>
    );
};

export default UniversalTheme;
