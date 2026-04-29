import HeroModern from '../components/blocks/HeroModern';
import SkillsBento from '../components/blocks/SkillsBento';
import ProjectsSpotlight from '../components/blocks/ProjectsSpotlight';

// Map string keys (used in JSON) to actual React Components
export const BlockRegistry = {
    'HeroModern': {
        component: HeroModern,
        label: 'Animated Hero (Modern)',
        defaultProps: {}
    },
    'SkillsBento': {
        component: SkillsBento,
        label: 'Skills Grid (Bento)',
        defaultProps: {}
    },
    'ProjectsSpotlight': {
        component: ProjectsSpotlight,
        label: 'Projects (Spotlight Cards)',
        defaultProps: {}
    },
    // Adding placeholders/generic blocks that we might need
    // We will implement these specific block components next if they don't exist
};

export const getBlockComponent = (type) => {
    return BlockRegistry[type]?.component || null;
};
