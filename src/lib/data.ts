import { PainPoint } from './types';

export const MOCK_PAIN_POINTS: PainPoint[] = [
    {
        id: '1',
        title: 'Need a better way to manage freelance invoices',
        description: 'I hate using Excel for my invoices, but Quickbooks is too expensive and complex for my small freelance business. I just need something simple that tracks payments and sends PDFs.',
        source: 'Reddit',
        sourceUrl: 'https://reddit.com/r/freelance',
        industry: 'Finance',
        painLevel: 'High',
        votes: 124,
        createdAt: '2023-10-25T10:00:00Z',
        tags: ['SaaS', 'B2B', 'Freelance']
    },
    {
        id: '2',
        title: 'AI summaries for long YouTube tutorials',
        description: 'I spend too much time watching 2-hour coding tutorials just to find one specific concept. Someone please build a tool that indexes video content by topic.',
        source: 'X',
        sourceUrl: 'https://twitter.com/user/status/123456',
        industry: 'Education',
        painLevel: 'Medium',
        votes: 89,
        createdAt: '2023-10-26T14:30:00Z',
        tags: ['AI', 'Content', 'Productivity']
    },
    {
        id: '3',
        title: 'Simple CRM for personal relationships',
        description: 'I forget to call my friends and family. I want a "personal CRM" that isn\'t sales-focused, just helps me keep in touch with people I care about.',
        source: 'HackerNews',
        industry: 'Lifestyle',
        painLevel: 'Medium',
        votes: 256,
        createdAt: '2023-10-24T09:15:00Z',
        tags: ['Mobile App', 'Consumer']
    },
    {
        id: '4',
        title: 'Marketplace for buying/selling side projects under $5k',
        description: 'MicroAcquire is great but mostly for bigger deals. I want to buy a small abandoned project for $500 and fix it up.',
        source: 'ProductHunt',
        industry: 'Business',
        painLevel: 'High',
        votes: 312,
        createdAt: '2023-10-27T11:20:00Z',
        tags: ['Marketplace', 'SaaS']
    },
    {
        id: '5',
        title: 'Automated meal planner for specific diets (Keto + Vegan)',
        description: 'It is impossible to find recipes that are both Keto and Vegan. I spend hours every week planning meals.',
        source: 'Reddit',
        industry: 'Health',
        painLevel: 'Low',
        votes: 45,
        createdAt: '2023-10-23T16:45:00Z',
        tags: ['App', 'Health']
    }
];
