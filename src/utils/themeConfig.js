// Theme Components import
import {
    Layout, Layers, Box, Cpu, Briefcase, Coffee, Terminal, Code,
    Grid, FileText, ArrowDown, Columns, Clock, Minus, Type, Palette, LayoutDashboard, Sparkles, Wand2
} from 'lucide-react';
import DynamicTheme from '../components/themes/DynamicTheme';
import ModernTheme from '../components/themes/ModernTheme';
import ProfessionalTheme from '../components/themes/ProfessionalTheme';
import SimpleTheme from '../components/themes/SimpleTheme';
import OldSchoolTheme from '../components/themes/OldSchoolTheme';
import GlassTheme from '../components/themes/GlassTheme';
import NeoTheme from '../components/themes/NeoTheme';
import NeonTheme from '../components/themes/NeonTheme';
import TerminalTheme from '../components/themes/TerminalTheme';
import HackTheme from '../components/themes/HackTheme';
import BentoTheme from '../components/themes/BentoTheme';
import NewsTheme from '../components/themes/NewsTheme';
import GameTheme from '../components/themes/GameTheme';
import OnePageTheme from '../components/themes/OnePageTheme';
import SplitTheme from '../components/themes/SplitTheme';
import UniversalTheme from '../components/themes/UniversalTheme';
import TimelineTheme from '../components/themes/TimelineTheme';
import MinimalTheme from '../components/themes/MinimalTheme';
import PaperTheme from '../components/themes/PaperTheme';
import HeroTheme from '../components/themes/HeroTheme';
import StudioTheme from '../components/themes/StudioTheme';
import DashboardTheme from '../components/themes/DashboardTheme';
import CorporateResumeTheme from '../components/themes/CorporateResumeTheme';
import CreativeCanvasTheme from '../components/themes/CreativeCanvasTheme';
import UltraModernTheme from '../components/themes/UltraModernTheme';
import ATSTheme from '../components/themes/ATSTheme';

export const themes = [
    {
        id: 'ai-generated',
        name: 'AI Generated',
        category: 'AI Generated',
        description: 'A theme generated uniquely for you by AI.',
        icon: Wand2,
        color: 'from-purple-600 to-pink-600',
        component: UniversalTheme,
        type: 'both' // It can adapt to both!
    },
    {
        id: 'modern',
        name: 'Modern',
        category: 'Trend',
        description: 'Clean, bold typography with vibrant gradients.',
        icon: Layout,
        color: 'from-blue-500 to-cyan-500',
        component: ModernTheme,
        type: 'portfolio'
    },
    {
        id: 'corporate_resume',
        name: 'Pro Resume',
        category: 'Professional',
        description: 'Clean, print-ready corporate layout.',
        icon: FileText,
        color: 'from-gray-700 to-gray-900',
        component: CorporateResumeTheme,
        type: 'resume'
    },
    {
        id: 'creative_canvas',
        name: 'Creative Canvas',
        category: 'Creative',
        description: 'Artistic, bold typography and layout.',
        icon: Palette,
        color: 'from-yellow-400 to-orange-500',
        component: CreativeCanvasTheme,
        type: 'portfolio'
    },
    {
        id: 'glass',
        name: 'Glassmorphism',
        category: 'Trend',
        description: 'Frosted glass effects, blurred backgrounds, transparency.',
        icon: Layers,
        color: 'from-purple-500 to-pink-500',
        component: GlassTheme,
        type: 'portfolio'
    },
    {
        id: 'neumorphism',
        name: 'Neumorphism',
        category: 'Trend',
        description: 'Soft interaction, raised elements, tactile feel.',
        icon: Box,
        color: 'from-gray-300 to-gray-400',
        component: NeoTheme,
        type: 'portfolio'
    },
    {
        id: 'neon',
        name: 'Dark Neon',
        category: 'Trend',
        description: 'Cyberpunk aesthetic, glowing text, dark mode.',
        icon: Cpu,
        color: 'from-fuchsia-600 to-purple-600',
        component: NeonTheme, // Implemented
        type: 'portfolio'
    },
    {
        id: 'professional',
        name: 'Professional',
        category: 'Professional',
        description: 'Traditional structure, serif fonts, trustworthy.',
        icon: Briefcase,
        color: 'from-slate-700 to-slate-900',
        component: ProfessionalTheme,
        type: 'both'
    },
    {
        id: 'simple',
        name: 'Simple',
        category: 'Minimal',
        description: 'Minimalist, whitespace-heavy, focus on content.',
        icon: Coffee,
        color: 'from-emerald-500 to-teal-500',
        component: SimpleTheme,
        type: 'resume'
    },
    {
        id: 'old',
        name: 'Old School',
        category: 'Retro',
        description: 'Retro 90s aesthetic or terminal style.',
        icon: Terminal,
        color: 'from-green-600 to-green-800',
        component: OldSchoolTheme,
        type: 'portfolio'
    },
    {
        id: 'hack',
        name: 'VScode / IDE',
        category: 'Developer',
        description: 'Code editor aesthetic with tabs and syntax highlighting.',
        icon: Code,
        color: 'from-blue-600 to-blue-800',
        component: HackTheme, // Implemented
        type: 'portfolio'
    },
    {
        id: 'terminal',
        name: 'Terminal',
        category: 'Developer',
        description: 'Command line interface with typing effects.',
        icon: Terminal,
        color: 'from-green-600 to-green-900',
        component: TerminalTheme,
        type: 'portfolio'
    },
    {
        id: 'bento',
        name: 'Bento Grid',
        category: 'Creative',
        description: 'Masonry grid layout (Apple style).',
        icon: Grid,
        color: 'from-orange-400 to-red-500',
        component: BentoTheme,
        type: 'portfolio'
    },
    {
        id: 'newspaper',
        name: 'The Daily Brew',
        category: 'Creative',
        description: 'Classic newspaper layout with serif fonts.',
        icon: FileText,
        color: 'from-stone-500 to-stone-700',
        component: NewsTheme,
        type: 'both'
    },
    {
        id: 'game',
        name: 'RPG Adventure',
        category: 'Creative',
        description: 'Gamified UI with stats and inventory.',
        icon: Cpu,
        color: 'from-yellow-600 to-yellow-800',
        component: GameTheme,
        type: 'portfolio'
    },
    {
        id: 'onepage',
        name: 'One Page Scroll',
        category: 'Layout',
        description: 'Smooth scrolling full-screen sections.',
        icon: ArrowDown,
        color: 'from-indigo-500 to-purple-600',
        component: OnePageTheme,
        type: 'portfolio'
    },
    {
        id: 'split',
        name: 'Split Screen',
        category: 'Layout',
        description: 'Fixed sidebar with scrollable content.',
        icon: Columns,
        color: 'from-slate-700 to-slate-900',
        component: SplitTheme,
        type: 'portfolio'
    },
    {
        id: 'timeline',
        name: 'Timeline Story',
        category: 'Layout',
        description: 'Vertical timeline journey.',
        icon: Clock,
        color: 'from-indigo-400 to-indigo-600',
        component: TimelineTheme,
        type: 'portfolio'
    },
    {
        id: 'minimal',
        name: 'Ultra Minimal',
        category: 'Minimal',
        description: 'Stark black and white, distraction-free.',
        icon: Minus,
        color: 'from-gray-200 to-gray-400',
        component: MinimalTheme,
        type: 'resume'
    },
    {
        id: 'paper',
        name: 'Resume Paper',
        category: 'Minimal',
        description: 'Traditional resume aesthetic, ready to print.',
        icon: FileText,
        color: 'from-stone-200 to-stone-400',
        component: PaperTheme,
        type: 'resume'
    },
    {
        id: 'hero',
        name: 'Hero Focused',
        category: 'Minimal',
        description: 'Massive typography, bold introduction.',
        icon: Type,
        color: 'from-yellow-400 to-yellow-600',
        component: HeroTheme,
        type: 'portfolio'
    },
    {
        id: 'studio',
        name: 'Creative Studio',
        category: 'Creative',
        description: 'High-end design studio aesthetic, dark mode.',
        icon: Palette,
        color: 'from-orange-500 to-red-600',
        component: StudioTheme,
        type: 'portfolio'
    },
    {
        id: 'dashboard',
        name: 'Dev Dashboard',
        category: 'Developer',
        description: 'Admin panel layout with data visualization.',
        icon: LayoutDashboard,
        color: 'from-blue-600 to-indigo-700',
        component: DashboardTheme,
        type: 'portfolio'
    },
    {
        id: 'ultramodern',
        name: 'Ultra Modern',
        category: 'Trend',
        description: 'Modular block system with high-precision animations.',
        icon: Sparkles,
        color: 'from-violet-500 to-fuchsia-500',
        component: UltraModernTheme,
        type: 'portfolio'
    },
    {
        id: 'ats',
        name: 'ATS Standard',
        category: 'Professional',
        description: 'Optimized for Applicant Tracking Systems. Text-only, clean, parseable.',
        icon: FileText,
        color: 'from-gray-500 to-gray-700',
        component: ATSTheme,
        type: 'resume'
    }
];

export const getThemeComponent = (id) => {
    const theme = themes.find(t => t.id === id);
    return theme ? theme.component : ModernTheme; // Default to Modern
};
