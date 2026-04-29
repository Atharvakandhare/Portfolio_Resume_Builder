export const generateAIContent = async (type, keywords) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const keywordsList = keywords.split(',').map(k => k.trim()).filter(Boolean);
    const keywordsStr = keywordsList.join(', ');

    if (type === 'bio') {
        const templates = [
            `I am a passionate developer with expertise in ${keywordsStr}. I love building scalable applications and solving complex problems.`,
            `Experienced professional proficient in ${keywordsStr}. Dedicated to creating elegant solutions and continuous learning.`,
            `Creative engineer specializing in ${keywordsStr}. I bring ideas to life through clean code and user-centric design.`
        ];
        return templates[Math.floor(Math.random() * templates.length)];
    }

    if (type === 'project') {
        const templates = [
            `A comprehensive project that utilizes ${keywordsStr} to deliver a seamless user experience.`,
            `This application demonstrates the power of ${keywordsStr} in solving real-world challenges.`,
            `Built with ${keywordsStr}, this project features robust architecture and intuitive design.`
        ];
        return templates[Math.floor(Math.random() * templates.length)];
    }

    return "Content generated based on your inputs.";
};
