import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const Card = ({ children, className, hover = false, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={hover ? { y: -5 } : {}}
            transition={{ duration: 0.4 }}
            className={clsx(
                "glass-card rounded-2xl p-6",
                "bg-gradient-to-b from-white/80 to-white/40 dark:from-white/10 dark:to-white/5",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export const CardTitle = ({ children, className }) => (
    <h3 className={clsx("text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-2", className)}>
        {children}
    </h3>
);

export const CardDescription = ({ children, className }) => (
    <p className={clsx("text-gray-600 dark:text-gray-400 text-sm leading-relaxed", className)}>
        {children}
    </p>
);
