import puter from '@heyputer/puter.js';

/**
 * Generates text content using Puter.js AI (GPT-4o/Claude).
 * @param {string} type - 'bio' or 'project'
 * @param {string} keywords - User provided keywords
 * @returns {Promise<string>} - Generated text
 */
export const generateAIContent = async (type, keywords) => {
    const isBio = type === 'bio';

    // System instruction for the AI to ensure consistent output format and tone
    const systemInstruction = `You are a professional career coach and copywriter helping a developer build their portfolio.
    
    TASK:
    ${isBio
            ? "Write a professional, impressive, and concise personal bio (approx 30-40 words). Highlight their key roles and skills."
            : "Write a compelling, technical project description (approx 40-50 words). Highlight the problem solved, technologies used, and impact."}

    CONSTRAINTS:
    - Use a professional, confident tone.
    - Do NOT use quotation marks.
    - Do NOT include filler text like "Here is a bio:" - just output the content directly.
    - Base the content strictly on the provided keywords.`;

    const prompt = `Keywords/Context: ${keywords}`;

    try {
        // We use GPT-4o-mini for a good balance of speed and quality, completely free via Puter.js
        const response = await puter.ai.chat(
            `${systemInstruction}\n\n${prompt}`,
            { model: 'gpt-4o-mini' }
        );

        // Puter returns an object, the content is usually in message.content or direct string depending on version, 
        // but standard chat interface returns a message object.
        // Based on docs: returns { message: { role: 'assistant', content: '...' } }
        return response?.message?.content || "AI generation failed. Please try again.";

    } catch (error) {
        console.error("Puter AI generation error:", error);

        // Handle specific Puter error codes if necessary, but generally throw to component
        if (error.code === 'AUTH_CANCELLED') {
            throw new Error("Authentication cancelled");
        }
        throw new Error("Failed to connect to AI service");
    }
};

/**
 * Analyzes resume against a job description or general best practices using AI.
 * @param {string} resumeText 
 * @param {string} jobDescription 
 * @returns {Promise<Object>} - Analysis result { score, feedback, missingKeywords, matchingKeywords }
 */
export const analyzeATS = async (resumeText, jobDescription) => {
    const isJobMatch = jobDescription && jobDescription.trim().length > 0;

    const systemInstruction = `You are an expert AI ATS (Applicant Tracking System) Scanner and Career Coach.
    
    TASK:
    Analyze the provided resume text ${isJobMatch ? "against the specific Job Description" : "for general best practices"}.
    
    OUTPUT FORMAT:
    Return a strictly valid JSON object with the following structure:
    {
        "score": number (0-100),
        "summary": "Brief 1-sentence summary of the resume's standing.",
        "missingKeywords": ["keyword1", "keyword2", ...], // critical missing hard/soft skills found in JD but not resume
        "matchingKeywords": ["keyword1", "keyword2", ...], // key skills found in both
        "improvements": ["Specific actionable advice 1", "Specific actionable advice 2", "Specific actionable advice 3"] // Max 5 bullet points
    }

    SCORING CRITERIA:
    - 0-40: Poor (Missing critical sections, very short, bad formatting)
    - 41-70: Average (Good basics, but vague or generic)
    - 71-85: Strong (Clear, quantified achievements, good keywords)
    - 86-100: Exceptional (Perfectly tailored, highly quantified, strong impact)
    
    ${isJobMatch ? "Focus heavily on keyword matching and relevance to the JD." : "Focus on quantification (metrics), action verbs, and clarity."}
    `;

    const prompt = `RESUME TEXT:\n${resumeText.slice(0, 8000)}\n\n${isJobMatch ? `JOB DESCRIPTION:\n${jobDescription.slice(0, 4000)}` : ""}`;

    try {
        const response = await puter.ai.chat(
            `${systemInstruction}\n\n${prompt}`,
            { model: 'gpt-4o' } // Using full GPT-4o for better analysis logic
        );

        let content = response?.message?.content || "";

        // Clean up markdown code blocks if present
        content = content.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(content);
    } catch (error) {
        console.error("AI ATS Scan failed:", error);
        throw new Error("Failed to analyze resume. Please try again.");
    }
};

/**
 * Enhances a specific experience entry with professional, metric-driven bullet points.
 * @param {string} role 
 * @param {string} company 
 * @param {string} currentDescription 
 * @returns {Promise<string>} - Enhanced description
 */
export const enhanceExperience = async (role, company, currentDescription) => {
    const systemInstruction = `You are a professional Resume Writer.
    
    TASK:
    Rewrite the user's experience description to be more impactful, distinct, and ATS-friendly.
    
    GUIDELINES:
    - Use strong action verbs (Spearheaded, Engineered, Optimized).
    - Focus on Achievements over Duties.
    - DONT use "I" or "We".
    - ADD believable placeholder metrics if none exist (e.g., "[X]%", "reduced latency by [Y]ms") but wrap them in brackets so the user knows to fill them.
    - Format as a clean bulleted list (using •).
    - Keep it under 200 words.
    
    CONTEXT:
    Role: ${role}
    Company: ${company}`;

    const prompt = `Current Draft:\n${currentDescription || "No description provided. Generate 3 strong bullet points for this role."}`;

    try {
        const response = await puter.ai.chat(
            `${systemInstruction}\n\n${prompt}`,
            { model: 'gpt-4o-mini' }
        );

        return response?.message?.content || currentDescription;
    } catch (error) {
        console.error("AI Enhance Error:", error);
        return currentDescription; // Fallback
    }
};

export const generateTargetedResume = async (currentData, jobDescription = '', userContext) => {
    // Determine mode: Targeted vs General
    const isTargeted = jobDescription && jobDescription.trim().length > 0;

    const basePrompt = `
    You are an expert Resume Writer and ATS Optimization Specialist.
    Your task is to REWRITE the user's resume data to be competitive and ATS-friendly.
    ${isTargeted ? `TARGET JOB DESCRIPTION:\n"${jobDescription}"` : 'FOCUS: General Professional Polish (High Impact, Action Verbs, Quantifiable Results)'}

    USER'S BACKGROUND / CURRENT RESUME:
    "${userContext}"

    INSTRUCTIONS:
    ${isTargeted
            ? '1. Analyze the Job Description for keywords.\n2. Rewrite Summary and Bullet points to match the JD.'
            : '1. Rewrite the Professional Summary to be concise and powerful.\n2. Rewrite Experience bullet points to use strong action verbs (e.g., "Orchestrated", "Developed", "Led") and focus on results/metrics.'}
    3. Ensure purely standard fields are returned.
    
    OUTPUT FORMAT (Strict JSON):
    {
        "fullName": "Name",
        "email": "Email",
        "phone": "Phone",
        "about": "Optimized summary",
        "skills": ["Skill 1", "Skill 2", ...],
        "experience": [
            {
                "company": "Company",
                "role": "Role",
                "startDate": "YYYY-MM",
                "endDate": "YYYY-MM",
                "description": "Optimized bullet points."
            }
        ]
    }
    
    IMPORTANT: Return ONLY JSON. Use the user's actual data, do not invent facts.
    `;

    try {
        const response = await window.puter.ai.chat(basePrompt, { model: 'gpt-4o-mini' });
        const text = response.message.content;

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        throw new Error("Failed to parse AI response");
    } catch (error) {
        console.error("AI Generation Error:", error);
        throw error;
    }
};

/**
 * Generates a complete JSON theme configuration based on a user prompt.
 * @param {string} prompt - User description of the desired theme (e.g., "Cyberpunk dark mode")
 * @returns {Promise<Object>} - The theme configuration object
 */
export const generateThemeConfig = async (prompt) => {
    const systemInstruction = `You are an expert UI/UX Designer and Frontend Architect specialized in creating award-winning, modern web portfolios.
    
    TASK:
    Generate a strictly valid JSON configuration for a portfolio website theme based on the user's description.
    
    DESIGN PHILOSOPHY:
    - **Modern & Creative**: Favor tech-forward aesthetics (e.g., Glassmorphism, Brutalism, Neomorphism, or Minimalist Tech).
    - **Typography**: Use modern, distinctive Google Fonts (e.g., 'Space Grotesk', 'Outfit', 'Clash Display', 'Syne', 'Manrope'). Avoid basic fonts like Arial.
    - **Animations**: Include animation properties for varied entrance effects (fade-up, float, scale-in).
    - **Visuals**: Use glowing accents, gradients, and distinct border styles.
    
    OUTPUT STRUCTURE (JSON ONLY):
    {
        "id": "ai_generated_${Date.now()}",
        "name": "AI Generated Theme",
        "colors": {
            "background": "hex", // e.g., #0f172a
            "surface": "hex",    // e.g., #1e293b
            "primary": "hex",    // e.g., #3b82f6
            "textPrimary": "hex", // e.g., #f1f5f9
            "textSecondary": "hex", // e.g., #94a3b8
            "accent": "hex",      // e.g., #8b5cf6
            "border": "hex"       // e.g., #334155
        },
        "typography": {
            "fontFamily": "font-name", // e.g., 'Space Grotesk'
            "headingSize": "text-4xl | text-5xl | text-6xl | text-7xl",
            "bodySize": "text-base | text-lg"
        },
        "props": {
            "borderRadius": "rounded-none | rounded-lg | rounded-2xl | rounded-3xl | rounded-full",
            "boxShadow": "shadow-none | shadow-md | shadow-xl | shadow-2xl | shadow-glow",
            "spacing": "comfortable | compact | spacious",
            "glassMorphism": boolean, // true/false
            "gradientText": boolean   // true/false
        },
        "animation": {
            "type": "fade-up | scale-in | slide-right | none",
            "duration": "duration-500 | duration-700 | duration-1000"
        },
        "layout": {
            "headerStyle": "centered | left | sidebar | floating",
            "sectionOrder": ["about", "skills", "experience", "projects", "education"]
        }
    }

    CONSTRAINTS:
    - Return ONLY valid JSON.
    - Ensure high contrast for accessibility.
    - Be bold with "Modern Tech" styles if the user asks for "Tech", "Developer", or "Creative".
    `;

    const userPrompt = `Description: ${prompt}`;

    try {
        const response = await window.puter.ai.chat(
            `${systemInstruction}\n\n${userPrompt}`,
            { model: 'gpt-4o' }
        );

        let content = response?.message?.content || "";
        // Clean markdown
        content = content.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(content);
    } catch (error) {
        console.error("AI Theme Generation Error:", error);
        throw new Error("Failed to generate theme configuration.");
    }
};
