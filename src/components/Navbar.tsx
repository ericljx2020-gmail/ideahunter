import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, LayoutDashboard, Home } from "lucide-react";

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <div className="bg-primary text-primary-foreground p-1 rounded">
                        <Sparkles className="w-5 h-5" />
                    </div>
                    IdeaHunter
                </Link>

                <div className="flex items-center gap-6">
                    <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2">
                        <LayoutDashboard className="w-4 h-4" />
                        Pain Points
                    </Link>
                    <Link href="/generator" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        Generator
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium hover:underline">
                        Login
                    </Link>
                    <Button size="sm">Get Started</Button>
                </div>
            </div>
        </nav>
    );
}
