import { PainPoint } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, MessageSquare, ExternalLink } from "lucide-react";
import Link from "next/link";

interface PainPointCardProps {
    painPoint: PainPoint;
}

export function PainPointCard({ painPoint }: PainPointCardProps) {
    return (
        <Card className="hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <CardTitle className="text-lg font-bold leading-tight">{painPoint.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                            <span>{painPoint.source}</span>
                            <span>•</span>
                            <span>{new Date(painPoint.createdAt).toLocaleDateString()}</span>
                        </CardDescription>
                    </div>
                    <Badge variant={painPoint.painLevel === 'High' ? 'destructive' : 'secondary'}>
                        {painPoint.painLevel} Pain
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-3">
                    {painPoint.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                    {painPoint.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                        </Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4 text-sm text-muted-foreground">
                <div className="flex gap-4">
                    <div className="flex items-center gap-1">
                        <ArrowUp className="w-4 h-4" />
                        <span>{painPoint.votes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>Analyze</span>
                    </div>
                </div>
                {painPoint.sourceUrl && (
                    <Link
                        href={painPoint.sourceUrl}
                        target="_blank"
                        className="flex items-center gap-1 hover:text-primary transition-colors"
                    >
                        Original Post <ExternalLink className="w-3 h-3" />
                    </Link>
                )}
            </CardFooter>
        </Card>
    );
}
