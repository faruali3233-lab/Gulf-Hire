
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function SubAgentCandidatesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Candidates</CardTitle>
                <CardDescription>Manage all candidates you have registered.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Candidate management feature coming soon.</p>
            </CardContent>
        </Card>
    );
}
