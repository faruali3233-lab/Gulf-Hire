
"use client";

import { useAuth, type SeekerProfile } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, AlertCircle, User, ShieldCheck, FileText, UploadCloud, Video, UserSquare, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";

const verificationSchema = z.object({
  bio: z.string().optional(),
  dob: z.string().optional(),
  languages: z.array(z.string()).optional(),
  passport: z.any().refine(files => files?.length > 0, "Passport copy is required."),
  aadhaarFront: z.any().refine(files => files?.length > 0, "Aadhaar front copy is required."),
  aadhaarBack: z.any().refine(files => files?.length > 0, "Aadhaar back copy is required."),
  aadhaarNumber: z.string().length(12, "Aadhaar number must be 12 digits."),
  resume: z.any().optional(),
  workVideo: z.any().optional(),
  fullPhoto: z.any().optional(),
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

const languageOptions = ["Hindi", "English", "Arabic", "Malayalam", "Other"];

export default function JobSeekerMyProfilePage() {
    const { seekerProfile, updateSeekerProfile, user } = useAuth();
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof verificationSchema>>({
        resolver: zodResolver(verificationSchema),
        defaultValues: {
            passport: undefined,
            aadhaarFront: undefined,
            aadhaarBack: undefined,
            aadhaarNumber: "",
            bio: seekerProfile?.preferences || "",
            dob: "",
            resume: undefined,
            workVideo: undefined,
            fullPhoto: undefined,
            languages: [],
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
          preferences: values.bio || seekerProfile.preferences,
        };
        
        updateSeekerProfile(updatedProfile);
        toast({
          title: "Documents Submitted for Review",
          description: "You will be notified once your verification is complete.",
        });
    };

    const handleSaveDraft = () => {
        toast({
          title: "Draft Saved",
          description: "Your changes have been saved. You can complete your profile later.",
        });
    }

    const VerificationForm = () => (
         <Form {...form}>
            <form onSubmit={form.handleSubmit(onVerificationSubmit)} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><UserSquare /> Profile Details</CardTitle>
                        <CardDescription>Add more details to make your profile stand out to recruiters.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20">
                                <AvatarFallback>{basics.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="text-lg font-bold">{basics.name}</h3>
                                <p className="text-muted-foreground">{basics.desiredJobTitle}</p>
                            </div>
                        </div>
                        <FormField control={form.control} name="bio" render={({ field }) => (
                            <FormItem><FormLabel>Your Bio / Summary</FormLabel><FormControl><Textarea rows={4} placeholder="Tell recruiters about your experience, skills, and career goals." {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                         <FormField control={form.control} name="dob" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Date of Birth</FormLabel>
                                <FormControl>
                                    <Input type="date" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="languages" render={() => (
                            <FormItem>
                                <FormLabel>Languages I Know</FormLabel>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {languageOptions.map(item => (
                                    <FormField
                                    key={item}
                                    control={form.control}
                                    name="languages"
                                    render={({ field }) => (
                                        <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl>
                                            <Checkbox
                                            checked={field.value?.includes(item)}
                                            onCheckedChange={checked => {
                                                return checked
                                                ? field.onChange([...(field.value || []), item])
                                                : field.onChange(field.value?.filter(value => value !== item))
                                            }}
                                            />
                                        </FormControl>
                                        <FormLabel className="font-normal">{item}</FormLabel>
                                        </FormItem>
                                    )}
                                    />
                                ))}
                                </div>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShieldCheck /> Identity Verification</CardTitle>
                        <CardDescription>This is required to apply for jobs. Documents are secure and only shared with verified recruiters.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <FormField control={form.control} name="passport" render={({ field }) => (
                            <FormItem><FormLabel>Passport Copy *</FormLabel><FormControl><Input type="file" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormMessage /></FormItem>
                        )} />
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="aadhaarFront" render={({ field }) => (
                                <FormItem><FormLabel>Aadhaar Card (Front) *</FormLabel><FormControl><Input type="file" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="aadhaarBack" render={({ field }) => (
                                <FormItem><FormLabel>Aadhaar Card (Back) *</FormLabel><FormControl><Input type="file" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </div>

                        <FormField control={form.control} name="aadhaarNumber" render={({ field }) => (
                            <FormItem><FormLabel>Aadhaar Number *</FormLabel><FormControl><Input placeholder="Enter your 12-digit Aadhaar number" {...field} maxLength={12} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><FileText /> Professional Documents</CardTitle>
                        <CardDescription>Upload your resume and an optional work video to showcase your skills.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <FormField control={form.control} name="resume" render={({ field }) => (
                            <FormItem><FormLabel>Resume/CV</FormLabel><FormControl><Input type="file" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormMessage /></FormItem>
                        )} />
                         <FormField control={form.control} name="fullPhoto" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full-length Photo (Optional)</FormLabel>
                                <FormControl><Input type="file" accept="image/*" onChange={(e) => field.onChange(e.target.files)} /></FormControl>
                                <FormDescription>A professional, full-length photo is recommended.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="workVideo" render={({ field }) => (
                            <FormItem><FormLabel>Work Video (Optional)</FormLabel><FormControl><Input type="file" accept="video/*" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormDescription>A short video (max 1 min) showing your skills.</FormDescription><FormMessage /></FormItem>
                        )} />
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                    <Button type="button" variant="outline" size="lg" onClick={handleSaveDraft}>Save as Draft</Button>
                    <Button type="submit" size="lg">Submit for Verification</Button>
                </div>
            </form>
        </Form>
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
                <CardFooter className="justify-center">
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
