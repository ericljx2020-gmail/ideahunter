import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { ArrowRight, Target, Zap, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 px-4 text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
            🚀 Discover your next big idea
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Turn Real Pain Points into <br />
            <span className="text-primary">Profitable Startups</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stop guessing what to build. We analyze Reddit, X, and Product Hunt to find real problems people are begging to be solved.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Browse Pain Points <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/generator">
              <Button size="lg" variant="outline">
                Generate Idea
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-secondary/30">
          <div className="container px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-2xl border space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Real-Time Monitoring</h3>
                <p className="text-muted-foreground">
                  We scrape Reddit, X, and niche forums 24/7 to catch "I wish this existed" posts the moment they go viral.
                </p>
              </div>
              <div className="bg-background p-8 rounded-2xl border space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">AI Idea Generator</h3>
                <p className="text-muted-foreground">
                  Input your skills (e.g. Python, React) and we'll generate a custom MVP plan that solves a real market need.
                </p>
              </div>
              <div className="bg-background p-8 rounded-2xl border space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Market Validation</h3>
                <p className="text-muted-foreground">
                  Get instant analysis on market size, competition, and potential revenue before you write a single line of code.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
