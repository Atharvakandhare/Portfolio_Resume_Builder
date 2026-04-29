import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export default function HeroModern({ userData }) {
    return (
        <div className="relative h-[40rem] flex flex-col items-center justify-center overflow-hidden bg-neutral-950 w-full rounded-md">
            {/* Background Beams / Gradient Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-neutral-950">
                <div className="absolute h-full w-full bg-[radial-gradient(#3f3f3f_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
            </div>

            <div className="relative z-20 max-w-4xl mx-auto text-center px-4">
                {userData.profileImage && (
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8 mx-auto w-24 h-24 rounded-full border-2 border-neutral-700 overflow-hidden shadow-2xl shadow-indigo-500/20"
                    >
                        <img src={userData.profileImage} alt={userData.fullName} className="w-full h-full object-cover" />
                    </motion.div>
                )}

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400"
                >
                    Hi, I'm {userData.fullName}
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="mt-4 font-normal text-base md:text-xl text-neutral-300 max-w-lg mx-auto leading-relaxed"
                >
                    {userData.about}
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-8 flex items-center justify-center gap-4"
                >
                    {userData.links?.github && (
                        <a href={userData.links.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-900 rounded-full border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800 transition-all text-white">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {userData.links?.linkedin && (
                        <a href={userData.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-900 rounded-full border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800 transition-all text-white">
                            <Linkedin className="w-5 h-5" />
                        </a>
                    )}
                    <a href={`mailto:${userData.email}`} className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-sm hover:from-indigo-600 hover:to-purple-600 transition-all flex items-center">
                        Contact Me <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                </motion.div>
            </div>
        </div>
    );
}
