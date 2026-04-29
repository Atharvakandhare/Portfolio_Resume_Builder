import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function ThemeToggle({ className }) {
    const { isDark, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className={clsx(
                "relative p-2 rounded-full transition-all duration-300 overflow-hidden group",
                isDark
                    ? "bg-white/10 hover:bg-white/20 text-yellow-300"
                    : "bg-indigo-100 hover:bg-indigo-200 text-indigo-600",
                className
            )}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
        >
            <motion.div
                initial={false}
                animate={{ rotate: isDark ? 0 : 180 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
            >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.div>
        </button>
    );
}
