
"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

const InfoRow = ({ label, value }: { label: string, value: React.ReactNode }) => (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 border-b">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <div className="text-sm text-foreground">{value || "N/A"}</div>
    </div>
);

export default function RecruiterMyProfilePage() {
    const { recruiterProfile } = useAuth();
    const router = useRouter();

    if (!recruiterProfile) {
        return (
            <div className="space-y-6">
                <Card><CardHeader><Skeleton className="h-8 w-1/2" /></CardHeader><CardContent><Skeleton className="h-48 w-full" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-8 w-1/2" /></CardHeader><CardContent><Skeleton className="h-32 w-full" /></CardContent></Card>
            </div>
        );
    }
    
    const recruiterId = "REC-927450";

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>My Profile</CardTitle>
                        <CardDescription>This is your verified recruiter information.</CardDescription>
                    </div>
                    <Button onClick={() => router.push('/recruiter/profile')}>Edit Profile</Button>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 flex flex-col items-center text-center">
                        <Avatar className="h-32 w-32 mb-4">
                            <AvatarImage src={recruiterProfile.profilePhotoUrl} />
                            <AvatarFallback>{recruiterProfile.yourName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h2 className="text-xl font-bold">{recruiterProfile.yourName}</h2>
                        <p className="text-muted-foreground">{recruiterProfile.yourEmail}</p>
                         <Badge variant="default" className="mt-2 text-base bg-green-100 text-green-800">
                            Verified
                        </Badge>
                    </div>
                    <div className="md:col-span-2">
                        <h3 className="font-semibold text-lg mb-2 border-b pb-2">Company Information</h3>
                        <InfoRow label="Recruiter ID" value={<Badge variant="outline">{recruiterId}</Badge>} />
                        <InfoRow label="Company Name" value={recruiterProfile.companyName || "N/A"} />
                        <InfoRow label="Website" value={recruiterProfile.companyWebsite ? <a href={recruiterProfile.companyWebsite} target="_blank" className="text-primary underline">{recruiterProfile.companyWebsite}</a> : "N/A"} />
                        <InfoRow label="Location" value={`${recruiterProfile.yourCity}, ${recruiterProfile.yourCountry.toUpperCase()}`} />
                        <InfoRow label="Description" value={recruiterProfile.companyDescription || "Not Provided"} />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

    
