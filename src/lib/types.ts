export interface PainPoint {
    id: string;
    title: string;
    description: string;
    source: 'Reddit' | 'X' | 'ProductHunt' | 'HackerNews' | 'AppStore';
    sourceUrl?: string;
    industry: string;
    painLevel: 'High' | 'Medium' | 'Low';
    votes: number;
    createdAt: string;
    tags: string[];
}

export interface Idea {
    id: string;
    title: string;
    description: string;
    targetAudience: string;
    painPointId?: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    cost: 'Low' | 'Medium' | 'High';
    estimatedRevenue: string;
    mvpFeatures: string[];
    roadmap: {
        month1: string[];
        month2: string[];
        month3: string[];
    };
    techStack: string[];
}

export interface UserSkills {
    skills: string[];
    budget: number;
    timeCommitment: number; // hours per week
    interest: string[];
}
