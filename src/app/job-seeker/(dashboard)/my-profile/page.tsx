"use client";

import { useAuth, type SeekerProfile } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, AlertCircle, User, ShieldCheck, FileText, UploadCloud } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const verificationSchema = z.object({
  passport: z.any().refine(files => files?.length > 0, "Passport copy is required."),
  aadhaar: z.any().refine(files => files?.length > 0, "Aadhaar copy is required."),
});


const kycVariant = (status: string | undefined) => {
    switch (status) {
        case "approved": return "default";
        case "pending": return "secondary";
        case "rejected": return "destructive";
        default: return "outline";
    }
}

const kycIcon = (status: string | undefined) => {
    switch (status) {
        case "approved": return <CheckCircle className="h-6 w-6 text-green-500" />;
        case "pending": return <Clock className="h-6 w-6 text-yellow-500" />;
        case "rejected": return <AlertCircle className="h-6 w-6 text-destructive" />;
        default: return <ShieldCheck className="h-6 w-6 text-muted-foreground" />;
    }
}

const InfoRow = ({ label, value }: { label: string, value?: string | number }) => (
    <div className="flex justify-between py-2 border-b last:border-b-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
    </div>
);


export default function JobSeekerMyProfilePage() {
    const { seekerProfile, updateSeekerProfile, user } = useAuth();
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof verificationSchema>>({
        resolver: zodResolver(verificationSchema),
        defaultValues: {
            passport: undefined,
            aadhaar: undefined,
        },
    });

    if (!seekerProfile || !user) {
        return (
             <div className="space-y-6">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        )
    }

    const { basics, kycStatus, kycSubmissionDate, kycRejectionReason } = seekerProfile;

    const onVerificationSubmit = (values: z.infer<typeof verificationSchema>) => {
        const updatedProfile: SeekerProfile = {
          ...seekerProfile,
          resumeUrl: "documents_provided", // Mark as provided
          kycStatus: 'pending',
          kycSubmissionDate: new Date().toISOString(),
        };
        
        updateSeekerProfile(updatedProfile);
        toast({
          title: "Documents Submitted for Review",
          description: "You will be notified once your verification is complete.",
        });
    };

    const VerificationForm = () => (
         <Card>
            <CardHeader>
                <CardTitle>Identity Verification</CardTitle>
                <CardDescription>Upload your documents to complete verification. This is required to apply for jobs.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onVerificationSubmit)} className="space-y-8">
                    <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>Secure & Confidential</AlertTitle>
                        <AlertDescription>
                            Your documents are encrypted and only shared with verified recruiters after you apply for a job.
                        </AlertDescription>
                    </Alert>

                    <FormField control={form.control} name="passport" render={({ field }) => (
                        <FormItem><FormLabel>Passport Copy *</FormLabel><FormControl><Input type="file" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormDescription>Upload a clear copy of your passport (first and last page).</FormDescription><FormMessage /></FormItem>
                    )} />

                    <FormField control={form.control} name="aadhaar" render={({ field }) => (
                        <FormItem><FormLabel>Aadhaar Card Copy *</FormLabel><FormControl><Input type="file" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormDescription>Upload a clear copy of your Aadhaar card (front and back).</FormDescription><FormMessage /></FormItem>
                    )} />

                    <p className="text-xs text-muted-foreground">
                        By submitting, you confirm you have read and agree to our{' '}
                        <Link href="/terms" className="underline">Terms of Service</Link>.
                    </p>

                    <div className="flex gap-4">
                        <Button type="submit" size="lg">Submit for Verification</Button>
                    </div>
                </form>
                </Form>
            </CardContent>
        </Card>
    );

    const VerificationStatus = () => (
         <Card className="w-full text-center p-8">
            <CardHeader className="items-center">
                <div className="mb-6">{kycIcon(kycStatus)}</div>
                <CardTitle className="text-3xl">{kycStatus === 'pending' ? 'Profile Under Review' : 'Verification Rejected'}</CardTitle>
                <CardDescription className="text-base mt-2">
                    {kycStatus === 'pending'
                        ? "We're verifying your documents. This usually takes 24-48 hours."
                        : `Reason: ${kycRejectionReason || 'Please review your uploaded documents and resubmit.'}`
                    }
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Badge variant={kycVariant(kycStatus)} className="text-lg px-4 py-1">{kycStatus?.toUpperCase()}</Badge>
            </CardContent>
            {kycStatus === 'rejected' && (
                <CardFooter>
                    <Button onClick={() => updateSeekerProfile({...seekerProfile, kycStatus: 'not_started'})}>Fix & Resubmit</Button>
                </CardFooter>
            )}
        </Card>
    );
    
    const VerifiedProfile = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-1 flex flex-col items-center p-6 text-center">
                <Avatar className="h-24 w-24 mb-4">
                    <AvatarFallback>{basics.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{basics.name}</h2>
                <p className="text-muted-foreground">{basics.desiredJobTitle}</p>
                <Badge variant="default" className="mt-4 gap-2 bg-green-100 text-green-800">
                    <ShieldCheck className="h-4 w-4" /> KYC Verified
                </Badge>
            </Card>
            <Card className="md:col-span-2">
                <CardHeader><CardTitle>Profile Details</CardTitle></CardHeader>
                <CardContent>
                    <InfoRow label="Full Name" value={basics.name} />
                    <InfoRow label="Desired Profession" value={basics.desiredJobTitle} />
                    <InfoRow label="Experience" value={`${basics.experienceYears} years`} />
                    <InfoRow label="Phone" value={user.phone} />
                    <InfoRow label="Preferences" value={seekerProfile.preferences} />
                </CardContent>
            </Card>
        </div>
    );

    return (
        <div className="space-y-6">
            {kycStatus === 'not_started' && <VerificationForm />}
            {(kycStatus === 'pending' || kycStatus === 'rejected') && <VerificationStatus />}
            {kycStatus === 'approved' && <VerifiedProfile />}
        </div>
    );
}
