
/**
 * Calculates a basic ATS Score (0-100) based on Resume Data and a Target Job Description 
 * @param {string} resumeText - Represents the full text content of the resume
 * @param {string} jobDescription - The target job description
 * @returns {Object} { score: number, missingKeywords: string[], foundKeywords: string[] }
 */

// Comprehensive list of common technical skills to prioritize
const commonTechSkills = [
    'javascript', 'typescript', 'react', 'next.js', 'node.js', 'python', 'java', 'c++', 'c#', 'sql', 'nosql', 'mongodb', 'postgresql', 'aws', 'docker', 'kubernetes', 'git', 'ci/cd', 'html', 'css', 'tailwind', 'redux', 'graphql', 'rest api', 'agile', 'scrum', 'machine learning', 'data analysis', 'figma'
];

// Expanded stop words including recruitment fluff
const stopWords = [
    'a', 'an', 'the', 'and', 'or', 'but', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'as',
    'experience', 'skills', 'work', 'job', 'requirements', 'responsibilities', 'we', 'you', 'your', 'candidate', 'will', 'be', 'have', 'has',
    'seeking', 'role', 'ideal', 'looking', 'opportunity', 'passionate', 'driven', 'ability', 'proficient', 'knowledge', 'understanding',
    'degree', 'bachelors', 'masters', 'qualification', 'preferred', 'plus', 'familiarity', 'tasks', 'duties'
];

export function calculateATSScore(resumeText, jobDescription) {
    const isGeneralScan = !jobDescription || !jobDescription.trim();
    let score = 0;

    // Weights change based on scan type
    const weights = isGeneralScan
        ? { sections: 40, formatting: 30, impact: 30 }
        : { keywords: 45, sections: 30, formatting: 25 };

    const resumeLower = resumeText.toLowerCase();

    // --- SHARED CHECKS ---

    // 1. Section Validation (Improved Regex)
    // Looking for headers on their own line or followed by a colon
    const requiredSections = ['experience', 'education', 'skills', 'projects', 'summary', 'contact'];
    const foundSections = requiredSections.filter(sec => {
        const regex = new RegExp(`(^|\\n)\\s*${sec}[\\s:]`, 'i');
        return regex.test(resumeText) || resumeLower.includes(sec); // Fallback to simple include if regex feels too strict for now
    });
    const sectionScoreRaw = (foundSections.length / requiredSections.length); // 0 to 1

    // 2. Formatting/Completeness
    let formatScoreRaw = 0; // 0 to 20 approx

    // Basics
    if (/\S+@\S+\.\S+/.test(resumeText)) formatScoreRaw += 5; // Email
    if (/\d{10,}/.test(resumeText.replace(/[^0-9]/g, ''))) formatScoreRaw += 5; // Phone

    // Length check
    const wordCount = resumeText.split(/\s+/).length;
    if (wordCount > 200) formatScoreRaw += 5;
    if (wordCount > 1000) formatScoreRaw -= 5;

    // Bullet Points Check (Crucial for ATS)
    // Checking for standard bullet characters or newlines starting with dashes
    const bulletCount = (resumeText.match(/^[ \t]*[•\-\*]/gm) || []).length;
    if (bulletCount > 5) formatScoreRaw += 5;

    // Normalize format score (max 20 -> 1.0)
    const formatScoreNormalized = Math.min(formatScoreRaw, 20) / 20;

    let resultDetails = {};
    let missingKeywords = [];
    let foundKeywords = [];
    let improvements = [];

    if (isGeneralScan) {
        // --- GENERAL SCAN LOGIC ---

        // 3. Impact & Content Quality
        const actionVerbs = ['led', 'managed', 'developed', 'created', 'implemented', 'designed', 'analyzed', 'improved', 'increased', 'reduced', 'achieved', 'collaborated', 'engineered', 'launched', 'optimized', 'spearheaded', 'orchestrated'];
        const foundActionVerbs = actionVerbs.filter(v => resumeLower.includes(v));
        const actionVerbRatio = Math.min(foundActionVerbs.length / 5, 1);

        const numberMatches = resumeText.match(/\d+%|\$\d+|\d+ [a-zA-Z]+/g) || [];
        const quantRatio = Math.min(numberMatches.length / 3, 1);

        const impactScoreRaw = (actionVerbRatio * 0.6) + (quantRatio * 0.4);

        score = (sectionScoreRaw * weights.sections) +
            (formatScoreNormalized * weights.formatting) +
            (impactScoreRaw * weights.impact);

        if (foundSections.length < requiredSections.length) {
            const missing = requiredSections.filter(s => !foundSections.includes(s));
            improvements.push(`Missing sections: ${missing.join(', ')}`);
        }
        if (wordCount < 200) improvements.push("Resume is too short. Aim for at least 200 words.");
        if (bulletCount < 5) improvements.push("Use more bullet points (•) for readability.");
        if (foundActionVerbs.length < 3) improvements.push("Use strong action verbs (e.g., Led, Developed).");
        if (numberMatches.length < 2) improvements.push("Quantify achievements (e.g., 'Increased efficiency by 20%').");

        resultDetails = {
            sectionScore: Math.round(sectionScoreRaw * weights.sections),
            formatScore: Math.round(formatScoreNormalized * weights.formatting),
            impactScore: Math.round(impactScoreRaw * weights.impact)
        };

    } else {
        // --- JD MATCH LOGIC ---

        // Improved Tokenizer
        const jdWords = jobDescription.toLowerCase()
            .replace(/[^a-z0-9\s.+\-#]/g, ' ') // Allow some tech chars like +, #, . (for C++, C#, Node.js)
            .split(/\s+/)
            .filter(w => w.length > 1 && !stopWords.includes(w));

        // Prioritize Tech Skills
        // If a word is in our commonTechSkills list, it's definitely a keyword.
        // Otherwise, it relies on frequency/uniqueness logic.
        const jdSkillMatches = commonTechSkills.filter(skill => jobDescription.toLowerCase().includes(skill));

        // Merge recognized skills with other frequent words
        const uniqueOtherWords = [...new Set(jdWords)].filter(w => !commonTechSkills.includes(w)).slice(0, 15);
        const allTargetKeywords = [...new Set([...jdSkillMatches, ...uniqueOtherWords])].slice(0, 25);

        foundKeywords = allTargetKeywords.filter(word => resumeLower.includes(word));
        missingKeywords = allTargetKeywords.filter(word => !resumeLower.includes(word));

        const keywordMatchRatio = foundKeywords.length / Math.max(allTargetKeywords.length, 1);

        // Calculate Final Score for JD Scan
        score = (keywordMatchRatio * weights.keywords) +
            (sectionScoreRaw * weights.sections) +
            (formatScoreNormalized * weights.formatting);

        resultDetails = {
            keywordScore: Math.round(keywordMatchRatio * weights.keywords),
            sectionScore: Math.round(sectionScoreRaw * weights.sections),
            formatScore: Math.round(formatScoreNormalized * weights.formatting)
        };
    }

    return {
        score: Math.min(Math.round(score), 100),
        missingKeywords,
        foundKeywords,
        improvements,
        isGeneralScan,
        details: resultDetails
    };
}

/**
 * Helper to convert userData object into a single string for analysis
 */
export function userDataToText(userData) {
    if (!userData) return "";

    const parts = [
        userData.fullName,
        userData.about,
        userData.email,
        userData.phone,
        userData.location,
        (userData.skills || []).join(' '),
        (userData.experience || []).map(e => `${e.role} ${e.company} ${e.description}`).join(' '),
        (userData.education || []).map(e => `${e.institution} ${e.degree}`).join(' '),
        (userData.projects || []).map(p => `${p.title} ${p.description} ${p.technologies}`).join(' ')
    ];

    return parts.filter(Boolean).join('\n');
}
