export const sampleTemplates = [
    {
        id: 'dev-portfolio-adv',
        name: 'Senior Full Stack Engineer (React/Node)',
        type: 'portfolio',
        description: 'A high-impact portfolio for senior engineers. Highlights architectural decisions, complex projects, and technical leadership.',
        themeConfig: {
            theme: 'glass',
            color: 'purple',
            font: 'mono',
            borderRadius: 'rounded-xl',
            density: 'comfortable',
            layout: 'modern'
        },
        userData: {
            fullName: 'David Kim',
            email: 'david.kim@tech-mail.com',
            phone: '+1 (415) 555-0123',
            about: 'Senior Full Stack Engineer with 7+ years of building scalable cloud-native applications. I specialize in React ecosystem, distributed systems, and improving developer velocity. Passionate about open source and mentorship.',
            links: {
                github: 'https://github.com/davidkim-dev',
                linkedin: 'https://linkedin.com/in/davidkim-dev',
                instagram: '',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'University of Washington',
                    degree: 'B.S. Computer Science',
                    startDate: '2014-09',
                    endDate: '2018-06',
                    score: '3.8 GPA'
                }
            ],
            skills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'AWS (Lambda, DynamoDB)', 'Docker', 'Kubernetes', 'GraphQL', 'System Design', 'CI/CD'],
            projects: [
                {
                    id: 101,
                    title: 'CloudScale Analytics Platform',
                    description: 'Architected and built a real-time analytics dashboard for IoT devices processing 50k+ events/second. Reduced data latency by 60% using Kinesis and WebSockets.',
                    link: 'https://github.com/davidkim-dev/cloudscale',
                    technologies: ['React', 'D3.js', 'AWS Kinesis', 'Node.js'],
                    image: null
                },
                {
                    id: 102,
                    title: 'DevOps CLI Tool',
                    description: 'Open-source CLI tool for automating microservice deployments. 2k+ stars on GitHub. Integrated with CircleCI and GitHub Actions.',
                    link: 'https://github.com/davidkim-dev/deploy-cli',
                    technologies: ['Go', 'Docker', 'CLI'],
                    image: null
                },
                {
                    id: 103,
                    title: 'E-Commerce Microservices Migration',
                    description: 'Led the migration of a monolithic e-commerce app to microservices, improving uptime to 99.99% and reducing build times by 40%.',
                    link: '',
                    technologies: ['Kubernetes', 'NestJS', 'PostgreSQL'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 201,
                    company: 'StreamLine Tech',
                    role: 'Senior Software Engineer',
                    startDate: '2021-03',
                    endDate: 'Present',
                    current: true,
                    description: 'Leading a team of 5 engineers to rebuild the core billing engine. Implemented feature flags to decouple deployment from release.'
                },
                {
                    id: 202,
                    company: 'Innovate Corp',
                    role: 'Software Engineer II',
                    startDate: '2018-07',
                    endDate: '2021-02',
                    current: false,
                    description: 'Developed key features for the flagship SaaS product using React and Redux. Optimized frontend performance, achieving a Lighthouse score of 95.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'David Kim - Senior Full Stack Engineer',
                description: 'Portfolio of David Kim, specializing in React, Node.js, and Cloud Architecture.',
                image: null
            }
        }
    },
    {
        id: 'pm-resume-pro',
        name: 'Product Manager (SaaS)',
        type: 'resume',
        description: 'A results-oriented resume for product managers. Focuses on metrics, strategy, and cross-functional leadership.',
        themeConfig: {
            theme: 'professional',
            color: 'blue',
            font: 'sans',
            borderRadius: 'rounded-none',
            density: 'compact',
            layout: 'classic'
        },
        userData: {
            fullName: 'Elena Rodriguez',
            email: 'elena.rodriguez@example.com',
            phone: '+1 (555) 987-1111',
            about: 'Strategic Product Manager with 5 years of experience in B2B SaaS. Expert in data-driven decision making, agile methodology, and product-led growth. Proven track record of increasing user retention and driving revenue growth.',
            links: {
                github: '',
                linkedin: 'https://linkedin.com/in/elenarodriguez-pm',
                instagram: '',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'MBA, INSEAD',
                    degree: 'Master of Business Administration',
                    startDate: '2018-09',
                    endDate: '2019-12',
                    score: ''
                },
                {
                    id: 2,
                    institution: 'University of California, Berkeley',
                    degree: 'B.A. Economics',
                    startDate: '2012-09',
                    endDate: '2016-05',
                    score: ''
                }
            ],
            skills: ['Product Strategy', 'Agile/Scrum', 'User Research', 'A/B Testing', 'SQL', 'Jira', 'Figma', 'Go-to-Market Strategy', 'Stakeholder Management'],
            projects: [],
            experience: [
                {
                    id: 301,
                    company: 'TaskMaster SaaS',
                    role: 'Senior Product Manager',
                    startDate: '2022-01',
                    endDate: 'Present',
                    current: true,
                    description: 'Lead the "Collaboration" product suite. Increased Daily Active Users (DAU) by 25% through the launch of real-time commenting features. Reduced churn by 15% by implementing a new onboarding flow based on user research.'
                },
                {
                    id: 302,
                    company: 'DataFlow Systems',
                    role: 'Product Manager',
                    startDate: '2020-01',
                    endDate: '2021-12',
                    current: false,
                    description: 'Owned the roadmap for the mobile application. Launched 3 major features on time and under budget. Collaborated with engineering and design to improve app store rating from 3.5 to 4.8 stars.'
                },
                {
                    id: 303,
                    company: 'FinTech Solutions',
                    role: 'Associate Product Manager',
                    startDate: '2016-07',
                    endDate: '2018-08',
                    current: false,
                    description: 'Conducted market analysis to identify new revenue opportunities. Managed the backlog for a scrum team of 4 engineers.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'Elena Rodriguez - Product Manager Resume',
                description: 'Resume of Elena Rodriguez, Senior Product Manager in B2B SaaS.',
                image: null
            }
        }
    },
    {
        id: 'designer-portfolio-creative',
        name: 'Creative Director / Visual Designer',
        type: 'portfolio',
        description: 'A vibrant portfolio designed to showcase visual work. Ideal for designers, artists, and illustrators.',
        themeConfig: {
            theme: 'creative',
            color: 'rose',
            font: 'sans',
            borderRadius: 'rounded-2xl',
            density: 'comfortable',
            layout: 'creative'
        },
        userData: {
            fullName: 'Marcus Thorne',
            email: 'marcus.design@studio.com',
            phone: '+1 (212) 555-8888',
            about: 'Multidisciplinary Creative Director with a passion for brand storytelling and immersive digital experiences. I blend minimal aesthetics with bold typography to create memorable visual identities.',
            links: {
                github: '',
                linkedin: 'https://linkedin.com/in/marcusthorne',
                instagram: 'https://instagram.com/marcus.creates',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'Parsons School of Design',
                    degree: 'BFA Communication Design',
                    startDate: '2015-09',
                    endDate: '2019-05',
                    score: 'Honors'
                }
            ],
            skills: ['Brand Identity', 'Art Direction', 'UI/UX Design', 'Typography', 'Adobe Creative Suite', 'Figma', 'Cinema 4D', 'Motion Graphics'],
            projects: [
                {
                    id: 401,
                    title: 'Lumina Brand Refresh',
                    description: 'Complete rebrand for a sustainable lighting startup. Delivered logo system, packaging design, and web style guide.',
                    link: 'https://behance.net',
                    technologies: ['Illustrator', 'Photoshop', 'InDesign'],
                    image: null
                },
                {
                    id: 402,
                    title: 'Neon Nights Festival',
                    description: 'Visual identity and motion graphics package for an electronic music festival. Social media assets drove a 40% increase in ticket sales.',
                    link: 'https://dribbble.com',
                    technologies: ['After Effects', 'Cinema 4D'],
                    image: null
                },
                {
                    id: 403,
                    title: 'Editorial Layouts 2024',
                    description: 'A curated collection of typographic layouts for fashion and lifestyle magazines.',
                    link: '',
                    technologies: ['InDesign', 'Typography'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 501,
                    company: 'Studio Bold',
                    role: 'Creative Director',
                    startDate: '2022-06',
                    endDate: 'Present',
                    current: true,
                    description: 'Directing creative strategy for global lifestyle brands. Managing a team of 8 designers and copywriters. Won "Best Rebrand" at the 2024 Design Awards.'
                },
                {
                    id: 502,
                    company: 'Agency X',
                    role: 'Senior Visual Designer',
                    startDate: '2019-06',
                    endDate: '2022-05',
                    current: false,
                    description: 'Led visual design for web and mobile campaigns. Mentored junior designers and established the agency’s motion design guidelines.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'Marcus Thorne - Creative Portfolio',
                description: 'Portfolio of Marcus Thorne, Creative Director and Visual Designer.',
                image: null
            }
        }
    },
    {
        id: 'marketing-resume-modern',
        name: 'Digital Marketing Specialist',
        type: 'resume',
        description: 'A modern, clean resume highlights marketing campaigns, analytics skills, and social media growth.',
        themeConfig: {
            theme: 'modern',
            color: 'emerald',
            font: 'sans',
            borderRadius: 'rounded-lg',
            density: 'comfortable',
            layout: 'modern'
        },
        userData: {
            fullName: 'Chloe Bennett',
            email: 'chloe.bennett@marketing.com',
            phone: '+1 (310) 555-4321',
            about: 'Data-driven Digital Marketing Specialist with 4 years of experience in SEO, SEM, and content strategy. Proven ability to increase organic traffic and ROI through targeted campaigns and detailed analytics.',
            links: {
                github: '',
                linkedin: 'https://linkedin.com/in/chloebennett-mktg',
                instagram: 'https://instagram.com/chloe.social',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'University of Southern California',
                    degree: 'B.A. Communications',
                    startDate: '2016-09',
                    endDate: '2020-05',
                    score: 'Dean\'s List'
                }
            ],
            skills: ['SEO/SEM', 'Google Analytics', 'Content Marketing', 'Social Media Strategy', 'Email Automation (Mailchimp)', 'Copywriting', 'HubSpot', 'Ahrefs'],
            projects: [],
            experience: [
                {
                    id: 601,
                    company: 'GrowthHack Agency',
                    role: 'Digital Marketing Manager',
                    startDate: '2022-08',
                    endDate: 'Present',
                    current: true,
                    description: 'Managed $50k monthly ad spend across Google and Meta. Improved ROAS by 35% through audience segmentation. Led a content team to produce 20+ SEO-optimized articles per month.'
                },
                {
                    id: 602,
                    company: 'EcoStyle Brand',
                    role: 'Social Media Specialist',
                    startDate: '2020-06',
                    endDate: '2022-07',
                    current: false,
                    description: 'Grew Instagram following from 5k to 50k organically in 18 months. Collaborated with influencers to launch 3 successful product lines. Analyzed engagement metrics to optimize posting schedule.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'Chloe Bennett - Digital Marketer Resume',
                description: 'Resume of Chloe Bennett, Digital Marketing Specialist.',
                image: null
            }
        }
    },
    {
        id: 'data-scientist-resume',
        name: 'Data Scientist (Machine Learning)',
        type: 'resume',
        description: 'Analytical resume highlighting modeling skills, Python proficiency, and business impact. Optimized for ATS with clear metrics.',
        themeConfig: {
            theme: 'technical', // Mapping to TerminalTheme/HackerTheme if available, otherwise Professional
            color: 'teal', // or emerald
            font: 'mono',
            borderRadius: 'rounded-none',
            density: 'compact',
            layout: 'modern'
        },
        userData: {
            fullName: 'Priya Patel',
            email: 'priya.patel@analytics.com',
            phone: '+1 (206) 555-0100',
            about: 'Data Scientist with 4 years of experience building predictive models and NLP solutions. Passionate about translating complex data into actionable business insights. Expert in Python, SQL, and TensorFlow.',
            links: {
                github: 'https://github.com/priyadata',
                linkedin: 'https://linkedin.com/in/priyapatel-ds',
                instagram: '',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'Georgia Institute of Technology',
                    degree: 'M.S. Analytics',
                    startDate: '2019-09',
                    endDate: '2021-05',
                    score: '4.0 GPA'
                },
                {
                    id: 2,
                    institution: 'University of Michigan',
                    degree: 'B.S. Statistics',
                    startDate: '2015-09',
                    endDate: '2019-05',
                    score: 'Summa Cum Laude'
                }
            ],
            skills: ['Python (Pandas, Scikit-learn)', 'SQL', 'TensorFlow/PyTorch', 'Data Visualization (Tableau)', 'NLP', 'A/B Testing', 'AWS SageMaker', 'Git'],
            projects: [
                {
                    id: 701,
                    title: 'Customer Churn Predictor',
                    description: 'Built an XGBoost model to predict customer churn, achieving 85% accuracy. Identified key risk factors, leading to a targeted retention campaign that saved $50k monthly.',
                    link: 'https://github.com/priyadata/churn-model',
                    technologies: ['Python', 'XGBoost', 'Flask'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 702,
                    company: 'FinTech Innovations',
                    role: 'Data Scientist II',
                    startDate: '2021-06',
                    endDate: 'Present',
                    current: true,
                    description: 'Deployed a real-time fraud detection model processing 1M+ transactions daily. Reduced false positives by 25%. Collaborated with product teams to define key metrics for new feature launches.'
                },
                {
                    id: 703,
                    company: 'Retail Analytics Inc.',
                    role: 'Junior Data Analyst',
                    startDate: '2020-06',
                    endDate: '2021-05',
                    current: false,
                    description: 'Automated weekly reporting using Python scripts, saving 10 hours of manual work per week. Created interactive Tableau dashboards for executive leadership.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'Priya Patel - Data Scientist Resume',
                description: 'Resume of Priya Patel, Data Scientist specializing in Machine Learning and NLP.',
                image: null
            }
        }
    },
    {
        id: 'ux-researcher-portfolio',
        name: 'UX Researcher / Designer',
        type: 'portfolio',
        description: 'A case-study focused portfolio. Ideal for showing research methods, user journeys, and data-driven design decisions.',
        themeConfig: {
            theme: 'minimal',
            color: 'rose',
            font: 'sans',
            borderRadius: 'rounded-2xl',
            density: 'comfortable',
            layout: 'creative'
        },
        userData: {
            fullName: 'Alex Jordan',
            email: 'alex.jordan@uxresearch.com',
            phone: '+1 (512) 555-9999',
            about: 'UX Researcher dedicated to understanding human behavior and improving digital experiences. I combine qualitative empathy with quantitative data to drive product strategy.',
            links: {
                github: '',
                linkedin: 'https://linkedin.com/in/alexjordan-ux',
                instagram: '',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'University of Texas at Austin',
                    degree: 'M.S. Human-Computer Interaction',
                    startDate: '2018-09',
                    endDate: '2020-05',
                    score: ''
                }
            ],
            skills: ['User Interviews', 'Usability Testing', 'Survey Design', 'Persona Creation', 'Journey Mapping', 'Figma', 'UserZoom', 'Accessibility (WCAG)'],
            projects: [
                {
                    id: 801,
                    title: 'Healthcare App Accessibility Audit',
                    description: 'Conducted a comprehensive accessibility audit for a major telemedicine app. Identified 45+ critical issues and provided actionable recommendations, resulting in WCAG 2.1 AA compliance.',
                    link: 'https://alexjordan.ux/health-audit',
                    technologies: ['Accessibility', 'Audit', 'WCAG'],
                    image: null
                },
                {
                    id: 802,
                    title: 'E-Commerce Checkout Optimization',
                    description: 'Led a mixed-methods study (10 interviews + 500 survey responses) to understand cart abandonment. Insights led to a redesign that increased conversion by 12%.',
                    link: 'https://alexjordan.ux/checkout-study',
                    technologies: ['User Testing', 'Data Analysis'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 803,
                    company: 'Global Tech',
                    role: 'UX Researcher',
                    startDate: '2022-01',
                    endDate: 'Present',
                    current: true,
                    description: 'Partner with 3 product squads to integrate research into the agile cycle. Established a rolling research program for continuous user feedback.'
                },
                {
                    id: 804,
                    company: 'Design & Co.',
                    role: 'UX Research Assistant',
                    startDate: '2020-06',
                    endDate: '2021-12',
                    current: false,
                    description: 'Recruited participants, moderated usability sessions, and synthesized findings into executive reports.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'Alex Jordan - UX Researcher Portfolio',
                description: 'Portfolio of Alex Jordan, UX Researcher and approaches to user-centric design.',
                image: null
            }
        }
    },
    {
        id: 'content-writer-portfolio',
        name: 'Content Writer & Copywriter',
        type: 'portfolio',
        description: 'A portfolio design ensuring text readability and categorizing writing samples. Perfect for showcasing blogs, articles, and ad copy.',
        themeConfig: {
            theme: 'paper', // Minimal read-focused theme
            color: 'orange', // or amber
            font: 'serif',
            borderRadius: 'rounded-md',
            density: 'comfortable',
            layout: 'classic'
        },
        userData: {
            fullName: 'Sarah Miller',
            email: 'sarah.miller@words.com',
            phone: '+1 (312) 555-2468',
            about: 'Versatile Content Writer and Copywriter with a knack for storytelling. I help B2B SaaS brands translate technical jargon into clear, converting copy. Featured in Forbes, TechCrunch, and more.',
            links: {
                github: '',
                linkedin: 'https://linkedin.com/in/sarahmiller-writer',
                instagram: 'https://instagram.com/sarahwrites',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'Northwestern University',
                    degree: 'B.A. English Literature',
                    startDate: '2016-09',
                    endDate: '2020-05',
                    score: ''
                }
            ],
            skills: ['SEO Copywriting', 'Blog Writing', 'Technical Writing', 'Email Marketing', 'Brand Voice', 'Content Strategy', 'Editing', 'CMS (WordPress)'],
            projects: [
                {
                    id: 901,
                    title: 'The Future of AI in Healthcare',
                    description: 'Long-form thought leadership article explaining AI adoption trends for hospital administrators. Ranked #1 on Google for target keywords.',
                    link: 'https://medium.com/@sarahmiller',
                    technologies: ['Article', 'SEO'],
                    image: null
                },
                {
                    id: 902,
                    title: 'SaaS Landing Page Redesign',
                    description: 'Rewrote the homepage copy for a project management tool. A/B testing showed a 40% increase in sign-ups compared to the old version.',
                    link: 'https://saas-example.com',
                    technologies: ['Copywriting', 'CRO'],
                    image: null
                },
                {
                    id: 903,
                    title: 'Email Nurture Sequence',
                    description: '5-part email series for onboarding new users. Achieved a 45% open rate and 15% click-through rate.',
                    link: '',
                    technologies: ['Email Marketing'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 904,
                    company: 'Freelance',
                    role: 'Senior Content Writer',
                    startDate: '2022-03',
                    endDate: 'Present',
                    current: true,
                    description: 'Manage content strategy for 3 recurring tech clients. Produce 4-6 high-quality blog posts per month per client.'
                },
                {
                    id: 905,
                    company: 'Digital Agency',
                    role: 'Copywriter',
                    startDate: '2020-06',
                    endDate: '2022-02',
                    current: false,
                    description: 'Collaborated with designers to create ad campaigns for social media. specialized in short-form punchy copy.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'Sarah Miller - Content Writer Portfolio',
                description: 'Portfolio of Sarah Miller, B2B SaaS Content Writer and Copywriter.',
                image: null
            }
        }
    },
    {
        id: 'intern-dev-resume',
        name: 'Entry Level Software Engineer (Intern)',
        type: 'resume',
        description: 'Focused on potential, academic projects, and relevant coursework. Ideal for students and fresh graduates.',
        themeConfig: {
            theme: 'simple',
            color: 'blue',
            font: 'sans',
            borderRadius: 'rounded-lg',
            density: 'compact',
            layout: 'modern'
        },
        userData: {
            fullName: 'Kevin Chen',
            email: 'kevin.chen@uni.edu',
            phone: '+1 (650) 555-0000',
            about: 'Computer Science student passionate about full-stack development. Eager to apply skills in Java, Python, and React to build impactful software. Fast learner with strong problem-solving abilities.',
            links: {
                github: 'https://github.com/kevinchen-student',
                linkedin: 'https://linkedin.com/in/kevinchen-student',
                instagram: '',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'University of Illinois Urbana-Champaign',
                    degree: 'B.S. Computer Science',
                    startDate: '2023-09',
                    endDate: '2027-05 (Expected)',
                    score: '3.9 GPA'
                }
            ],
            skills: ['Java', 'Python', 'React', 'Data Structures', 'Algorithms', 'Git', 'HTML/CSS', 'Problem Solving'],
            projects: [ // Projects are crucial for interns
                {
                    id: 1001,
                    title: 'Personal Finance Tracker',
                    description: 'Built a web app to track daily expenses using React and Firebase. Implemented user authentication and visualized spending habits with charts.',
                    link: 'https://github.com/kevinchen/finance-tracker',
                    technologies: ['React', 'Firebase', 'Chart.js'],
                    image: null
                },
                {
                    id: 1002,
                    title: 'Weather Telegram Bot',
                    description: 'Developed a Python script that fetches real-time weather data from an API and sends daily reports to users via Telegram.',
                    link: 'https://github.com/kevinchen/weather-bot',
                    technologies: ['Python', 'API', 'Telegram Bot'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 1003,
                    company: 'University Tech Services',
                    role: 'IT Support Assistant',
                    startDate: '2023-09',
                    endDate: 'Present',
                    current: true,
                    description: 'Troubleshoot hardware and software issues for students and faculty. Assisted in re-imaging 50+ lab computers for the new semester.'
                },
                {
                    id: 1004,
                    company: 'Coding Club',
                    role: 'Vice President',
                    startDate: '2022-09',
                    endDate: '2023-06',
                    current: false,
                    description: 'Organized weekly coding workshops for 30+ members. Mentored younger students in Python basics.'
                }
            ],
            profileImage: null,
            seo: {
                title: 'Kevin Chen - Software Engineer Intern Resume',
                description: 'Resume of Kevin Chen, striving for a Software Engineering Internship.',
                image: null
            }
        }
    },
    {
        id: 'ios-dev-bento',
        name: 'iOS Developer (Bento Grid)',
        type: 'portfolio',
        description: 'Trendy "Bento Box" grid layout popular on verified Twitter/X profiles. Perfect for showcasing apps and social proof.',
        themeConfig: {
            theme: 'bento',
            color: 'blue',
            font: 'sans',
            borderRadius: 'rounded-3xl',
            density: 'comfortable',
            layout: 'modern'
        },
        userData: {
            fullName: 'Jordan Lee',
            email: 'jordan.ios@dev.com',
            phone: '',
            about: 'iOS Engineer obsessed with fluid animations and pixel-perfect UIs. Building apps that have been featured on the App Store 3x.',
            links: {
                github: 'https://github.com/jordan-ios',
                linkedin: 'https://linkedin.com/in/jordan-ios',
                instagram: 'https://instagram.com/jordan.swift',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'Stanford University',
                    degree: 'B.S. Computer Science',
                    startDate: '2016-09',
                    endDate: '2020-05',
                    score: ''
                }
            ],
            skills: ['Swift', 'SwiftUI', 'UIKit', 'Core Data', 'Combine', 'XCTest', 'App Store Deploy', 'Figma'],
            projects: [
                {
                    id: 1101,
                    title: 'FocusFlow',
                    description: 'Productivity timer app with Live Activities support. 50k+ downloads in first month. Featured in "Apps We Love".',
                    link: 'https://apps.apple.com',
                    technologies: ['SwiftUI', 'Live Activities'],
                    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop'
                },
                {
                    id: 1102,
                    title: 'CryptoWatch Mobile',
                    description: 'Real-time cryptocurrency tracker. Implemented custom charting library and secure wallet integration.',
                    link: 'https://github.com/jordan-ios/crypto',
                    technologies: ['Swift', 'Combine', 'Charts'],
                    image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1000&auto=format&fit=crop'
                },
                {
                    id: 1103,
                    title: 'SocialKit SDK',
                    description: 'Open source Swift package for easy social media sharing. Used by 200+ other developers.',
                    link: 'https://github.com',
                    technologies: ['Swift Package Manager'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 1104,
                    company: 'AppStart Inc.',
                    role: 'Lead iOS Engineer',
                    startDate: '2022-03',
                    endDate: 'Present',
                    current: true,
                    description: 'Architecting the main consumer app. Migrated 40% of legacy Obj-C code to SwiftUI. Improved heavy table view scrolling performance by 60fps.'
                },
                {
                    id: 1105,
                    company: 'Freelance',
                    role: 'Mobile Developer',
                    startDate: '2020-06',
                    endDate: '2022-02',
                    current: false,
                    description: 'Shipped 5 apps for varying clients (Health, Finance, Social). Managed full lifecycle from design to App Store submission.'
                }
            ],
            profileImage: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1000&auto=format&fit=crop', // Memoji style placeholder
            seo: {
                title: 'Jordan Lee - iOS Developer Portfolio',
                description: 'Bento-style portfolio of Jordan Lee, iOS Engineer.',
                image: null
            }
        }
    },
    {
        id: 'ui-designer-neo',
        name: 'UI/UX Designer (Neumorphism)',
        type: 'portfolio',
        description: 'Soft UI (Neumorphism) aesthetic. Distinctive, tangible feel that stands out from flat design.',
        themeConfig: {
            theme: 'neumorphism',
            color: 'cyan',
            font: 'sans',
            borderRadius: 'rounded-2xl',
            density: 'comfortable',
            layout: 'modern'
        },
        userData: {
            fullName: 'Casey Design',
            email: 'casey@design.io',
            phone: '',
            about: 'Digital Product Designer focused on micro-interactions and accessibility. I believe interfaces should feel as good as they look.',
            links: {
                github: '',
                linkedin: 'https://linkedin.com/in/casey-design',
                instagram: 'https://instagram.com/casey.draws',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'Rhode Island School of Design',
                    degree: 'BFA Graphic Design',
                    startDate: '2017-09',
                    endDate: '2021-05',
                    score: ''
                }
            ],
            skills: ['Figma', 'Prototyping', 'Design Systems', 'HTML/CSS', 'Principle', 'Inclusive Design', 'User Research'],
            projects: [
                {
                    id: 1201,
                    title: 'Banking App Redesign',
                    description: 'Complete overhaul of a legacy banking app. Focused on simplifying the transfer flow and adding dark mode support.',
                    link: 'https://dribbble.com',
                    technologies: ['Figma', 'Prototyping'],
                    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop'
                },
                {
                    id: 1202,
                    title: 'Smart Home Hub',
                    description: 'Interface design for a smart home tablet controller. Used neumorphic elements to create tactile controls for lights and thermostat.',
                    link: 'https://behance.net',
                    technologies: ['UI Design', 'Neumorphism'],
                    image: 'https://images.unsplash.com/photo-1558002038-1091a166111c?q=80&w=1000&auto=format&fit=crop'
                }
            ],
            experience: [
                {
                    id: 1203,
                    company: 'Creative Studio',
                    role: 'Product Designer',
                    startDate: '2021-06',
                    endDate: 'Present',
                    current: true,
                    description: 'Leading design for fintech clients. Established a shared component library used across 4 different projects.'
                }
            ],
            profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
            seo: {
                title: 'Casey - Neumorphism Portfolio',
                description: 'Portfolio of Casey, exploring Soft UI design trends.',
                image: null
            }
        }
    },
    {
        id: 'backend-eng-hack',
        name: 'Backend Engineer (VS Code)',
        type: 'portfolio',
        description: 'A portfolio that looks like a code editor (VS Code). Syntax highlighting, file tree navigation, and dark mode.',
        themeConfig: {
            theme: 'hack',
            color: 'blue',
            font: 'mono',
            borderRadius: 'rounded-none',
            density: 'compact',
            layout: 'modern'
        },
        userData: {
            fullName: 'Michael Torvalds',
            email: 'root@ssh.io',
            phone: '',
            about: 'Backend Systems Engineer. I write clean, efficient, and well-documented code. Experienced in high-concurrency environments and distributed databases.',
            links: {
                github: 'https://github.com/mtorvalds',
                linkedin: 'https://linkedin.com/in/mtorvalds',
                instagram: '',
                facebook: ''
            },
            education: [
                {
                    id: 1,
                    institution: 'MIT',
                    degree: 'M.S. Computer Science',
                    startDate: '2015-09',
                    endDate: '2017-05',
                    score: '4.0'
                }
            ],
            skills: ['Rust', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'Kubernetes', 'gRPC'],
            projects: [ // Backend projects often lack images, but themes handle that
                {
                    id: 1301,
                    title: 'Distributed Cache in Rust',
                    description: 'A high-performance distributed caching system inspired by Redis. Handles 100k requests/sec with <5ms latency.',
                    link: 'https://github.com/mtorvalds/fast-cache',
                    technologies: ['Rust', 'Networking'],
                    image: null
                },
                {
                    id: 1302,
                    title: 'Microservices Mesh',
                    description: 'Custom service mesh implementation for managing traffic between 50+ microservices. Includes circuit breaking and retries.',
                    link: 'https://github.com',
                    technologies: ['Go', 'gRPC'],
                    image: null
                }
            ],
            experience: [
                {
                    id: 1303,
                    company: 'Cloud Corp',
                    role: 'Principal Backend Engineer',
                    startDate: '2019-08',
                    endDate: 'Present',
                    current: true,
                    description: 'Optimized core search algorithms, reducing infrastructure costs by 30%. Mentored junior devs on concurrency patterns in Go.'
                },
                {
                    id: 1304,
                    company: 'Startup.io',
                    role: 'Backend Developer',
                    startDate: '2017-06',
                    endDate: '2019-07',
                    current: false,
                    description: 'Built the initial MVP backend API using Django and various AWS services.'
                }
            ],
            profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
            seo: {
                title: 'Michael Torvalds - Backend Engineer',
                description: 'VS Code style portfolio for Backend Engineering.',
                image: null
            }
        }
    }
];
