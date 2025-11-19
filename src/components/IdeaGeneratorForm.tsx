"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import { Idea } from "@/lib/types";

export function IdeaGeneratorForm() {
    const [loading, setLoading] = useState(false);
    const [idea, setIdea] = useState<Idea | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            skills: (formData.get('skills') as string).split(',').map(s => s.trim()),
            interest: (formData.get('interests') as string).split(',').map(s => s.trim()),
            budget: formData.get('budget'),
        };

        try {
            const res = await fetch('/api/generate-idea', {
                method: 'POST',
                body: JSON.stringify(data),
            });
            const result = await res.json();
            setIdea(result);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <Card className="h-fit">
                <CardHeader>
                    <CardTitle>Generate Your Startup Idea</CardTitle>
                    <CardDescription>
                        Enter your skills and interests to get a tailored business plan.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Your Skills (comma separated)</label>
                            <input
                                name="skills"
                                required
                                placeholder="e.g. Python, React, Marketing"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Interests / Industries</label>
                            <input
                                name="interests"
                                required
                                placeholder="e.g. SaaS, Health, Education"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Budget ($)</label>
                            <input
                                name="budget"
                                type="number"
                                placeholder="1000"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2 h-4 w-4" />
                                    Generate Idea
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {idea && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="border-primary/50 bg-primary/5">
                        <CardHeader>
                            <CardTitle className="text-2xl text-primary">{idea.title}</CardTitle>
                            <CardDescription>{idea.targetAudience} • {idea.estimatedRevenue}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p>{idea.description}</p>

                            <div>
                                <h4 className="font-semibold mb-2">MVP Features</h4>
                                <ul className="list-disc list-inside text-sm text-muted-foreground">
                                    {idea.mvpFeatures.map((f, i) => <li key={i}>{f}</li>)}
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-2">Tech Stack</h4>
                                <div className="flex gap-2 flex-wrap">
                                    {idea.techStack.map((t) => (
                                        <span key={t} className="px-2 py-1 bg-background rounded border text-xs">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Execution Roadmap</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4">
                                <div className="relative pl-4 border-l-2 border-muted">
                                    <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-primary" />
                                    <h4 className="font-semibold text-sm">Month 1</h4>
                                    <p className="text-sm text-muted-foreground">{idea.roadmap.month1.join(", ")}</p>
                                </div>
                                <div className="relative pl-4 border-l-2 border-muted">
                                    <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-primary" />
                                    <h4 className="font-semibold text-sm">Month 2</h4>
                                    <p className="text-sm text-muted-foreground">{idea.roadmap.month2.join(", ")}</p>
                                </div>
                                <div className="relative pl-4 border-l-2 border-muted">
                                    <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-primary" />
                                    <h4 className="font-semibold text-sm">Month 3</h4>
                                    <p className="text-sm text-muted-foreground">{idea.roadmap.month3.join(", ")}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
