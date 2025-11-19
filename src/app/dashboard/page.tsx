"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { PainPointCard } from "@/components/PainPointCard";
import { PainPoint } from "@/lib/types";
import { Loader2, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
    const [painPoints, setPainPoints] = useState<PainPoint[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>('All');

    useEffect(() => {
        const fetchPainPoints = async () => {
            try {
                const res = await fetch('/api/pain-points');
                const data = await res.json();
                setPainPoints(data);
            } catch (error) {
                console.error("Failed to fetch pain points", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPainPoints();
    }, []);

    const industries = ['All', ...Array.from(new Set(painPoints.map(p => p.industry)))];
    const filteredPoints = filter === 'All'
        ? painPoints
        : painPoints.filter(p => p.industry === filter);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="container px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Pain Points Radar</h1>
                        <p className="text-muted-foreground">Real-time feed of market gaps and user complaints.</p>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 max-w-full">
                        {industries.map(ind => (
                            <Button
                                key={ind}
                                variant={filter === ind ? "default" : "outline"}
                                size="sm"
                                onClick={() => setFilter(ind)}
                            >
                                {ind}
                            </Button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPoints.map((pp) => (
                            <PainPointCard key={pp.id} painPoint={pp} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
