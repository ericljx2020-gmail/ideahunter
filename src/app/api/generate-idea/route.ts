import { NextResponse } from 'next/server';
import { Idea } from '@/lib/types';

export async function POST(request: Request) {
    const body = await request.json();
    const { skills, interest } = body;

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock generated idea based on input (simple logic for MVP)
    const generatedIdea: Idea = {
        id: Math.random().toString(36).substring(7),
        title: `AI-Powered ${interest?.[0] || 'SaaS'} Tool for ${skills?.[0] || 'Developers'}`,
        description: `A platform that uses ${skills?.[0] || 'Python'} to automate workflows in the ${interest?.[0] || 'Tech'} industry. It solves the problem of manual data entry by using AI agents.`,
        targetAudience: 'Small Business Owners',
        difficulty: 'Medium',
        cost: 'Low',
        estimatedRevenue: '$5k - $10k / month',
        mvpFeatures: [
            'User Authentication',
            'Data Dashboard',
            'AI Processing Pipeline',
            'Export functionality'
        ],
        roadmap: {
            month1: ['Market Research', 'Prototype UI', 'Set up Database'],
            month2: ['Develop Core API', 'Integrate AI Model', 'Alpha Testing'],
            month3: ['Launch Beta', 'Content Marketing', 'Gather User Feedback']
        },
        techStack: ['Next.js', 'Tailwind CSS', 'OpenAI API', 'Supabase']
    };

    return NextResponse.json(generatedIdea);
}
