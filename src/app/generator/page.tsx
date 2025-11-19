import { Navbar } from "@/components/Navbar";
import { IdeaGeneratorForm } from "@/components/IdeaGeneratorForm";

export default function GeneratorPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="container px-4 py-8 max-w-5xl mx-auto">
                <div className="mb-8 space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">AI Idea Generator</h1>
                    <p className="text-muted-foreground">
                        Tell us what you're good at, and we'll tell you what to build.
                    </p>
                </div>

                <IdeaGeneratorForm />
            </main>
        </div>
    );
}
