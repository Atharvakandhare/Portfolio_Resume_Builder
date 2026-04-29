import React from 'react';
import clsx from 'clsx';

export const Input = ({ label, className, error, ...props }) => {
    return (
        <div className="w-full">
            {label && <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 ml-1">{label}</label>}
            <input
                className={clsx(
                    "w-full rounded-xl px-4 py-3 transition-all duration-300",
                    "bg-white border border-gray-300 text-black placeholder:text-gray-500", // Light Mode
                    "dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder:text-gray-400", // Dark Mode
                    "focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20",
                    "active:bg-gray-50 dark:active:bg-slate-800", // Active state
                    className
                )}
                {...props}
            />
            {error && <p className="text-red-500 dark:text-red-400 text-xs mt-1 ml-1">{error}</p>}
        </div>
    );
};

export const TextArea = ({ label, className, error, ...props }) => {
    return (
        <div className="w-full">
            {label && <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 ml-1">{label}</label>}
            <textarea
                className={clsx(
                    "w-full rounded-xl px-4 py-3 transition-all duration-300 min-h-[100px]",
                    "bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400", // Light Mode
                    "dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder:text-gray-600", // Dark Mode
                    "focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500",
                    "dark:focus:bg-white/10",
                    "hover:border-gray-300 dark:hover:border-white/20",
                    error && "border-red-500 dark:border-red-500 focus:border-red-500 dark:focus:border-red-500",
                    className
                )}
                {...props}
            />
            {error && <p className="text-red-500 dark:text-red-400 text-xs mt-1 ml-1">{error}</p>}
        </div>
    );
};
