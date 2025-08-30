
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth, type SeekerProfile } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { format, parse } from "date-fns";
import { useEffect, useState } from "react";
import { Clock, CheckCircle, AlertCircle, UploadCloud, User, Briefcase, BadgeInfo } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";

// Schema for the full profile form
const profileSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  dob: z.string().refine((val) => /^\d{4}-\d{2}-\d{2}$/.test(val), "Please use YYYY-MM-DD format."),
  bio: z.string().optional(),
  languages: z.array(z.string()).optional(),
  
  // Documents
  profilePhoto: z.any().refine(files => files?.length > 0, "Profile photo is required."),
  fullPhoto: z.any().optional(),
  resume: z.any().optional(),
  workVideo: z.any().optional(),
  
  // Verification
  passport: z.any().refine(files => files?.length > 0, "Passport is required."),
  aadhaarFront: z.any().refine(files => files?.length > 0, "Aadhaar front is required."),
  aadhaarBack: z.any().refine(files => files?.length > 0, "Aadhaar back is required."),
  aadhaarNumber: z.string().regex(/^\d{12}$/, "Aadhaar number must be 12 digits."),
});

// Component for the profile form
function ProfileForm({ seekerProfile, onSubmit }: { seekerProfile: SeekerProfile | null, onSubmit: (values: z.infer<typeof profileSchema>) => void }) {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  
  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: seekerProfile?.basics.name || "",
      dob: "",
      bio: "",
      languages: [],
      aadhaarNumber: "",
    },
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: "profilePhoto" | "fullPhoto" | "resume" | "workVideo" | "passport" | "aadhaarFront" | "aadhaarBack") => {
    const file = e.target.files?.[0];
    if (file) {
      if (fieldName === 'profilePhoto') {
        const reader = new FileReader();
        reader.onloadend = () => setPhotoPreview(reader.result as string);
        reader.readAsDataURL(file);
      }
      form.setValue(fieldName, e.target.files);
      form.clearErrors(fieldName);
    }
  };

  const languageOptions = ["Hindi", "English", "Arabic", "Malayalam", "Other"];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Profile Details</CardTitle>
            <CardDescription>This information helps recruiters get to know you.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField control={form.control} name="fullName" render={({ field }) => (
                <FormItem><FormLabel>Full Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="dob" render={({ field }) => (
                <FormItem><FormLabel>Date of Birth *</FormLabel><FormControl><Input placeholder="YYYY-MM-DD" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
            <FormField control={form.control} name="bio" render={({ field }) => (
                <FormItem><FormLabel>Bio / Summary (Optional)</FormLabel><FormControl><Textarea placeholder="Tell recruiters about your experience and career goals." {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="languages" render={() => (
              <FormItem>
                <FormLabel>Languages I Know</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {languageOptions.map(item => (
                    <FormField key={item} control={form.control} name="languages" render={({ field }) => (
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox checked={field.value?.includes(item)} onCheckedChange={checked => {
                            return checked ? field.onChange([...(field.value || []), item]) : field.onChange(field.value?.filter(value => value !== item))
                          }} />
                        </FormControl>
                        <FormLabel className="font-normal">{item}</FormLabel>
                      </FormItem>
                    )} />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )} />
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Identity & Verification</CardTitle>
                <CardDescription>Your documents are stored securely and only shared with verified recruiters after you apply.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <FormField control={form.control} name="passport" render={() => (
                        <FormItem><FormLabel>Passport Copy *</FormLabel><FormControl><Input type="file" onChange={(e) => handlePhotoChange(e, 'passport')} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="aadhaarNumber" render={({ field }) => (
                        <FormItem><FormLabel>Aadhaar Number *</FormLabel><FormControl><Input maxLength={12} {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="aadhaarFront" render={() => (
                        <FormItem><FormLabel>Aadhaar Front *</FormLabel><FormControl><Input type="file" onChange={(e) => handlePhotoChange(e, 'aadhaarFront')} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="aadhaarBack" render={() => (
                        <FormItem><FormLabel>Aadhaar Back *</FormLabel><FormControl><Input type="file" onChange={(e) => handlePhotoChange(e, 'aadhaarBack')} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Professional Documents</CardTitle>
                 <CardDescription>These documents help you stand out to recruiters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <FormField control={form.control} name="profilePhoto" render={() => (
                      <FormItem className="flex flex-col items-center">
                        <FormLabel htmlFor="photo-upload" className="cursor-pointer">
                           Profile Photo <span className="text-destructive">*</span>
                           <Avatar className="h-32 w-32 mt-2">
                            <AvatarImage src={photoPreview || undefined} />
                            <AvatarFallback><UploadCloud className="h-8 w-8 text-muted-foreground" /></AvatarFallback>
                           </Avatar>
                        </FormLabel>
                        <FormControl><Input id="photo-upload" type="file" className="hidden" accept=".jpg,.jpeg,.png" onChange={(e) => handlePhotoChange(e, 'profilePhoto')} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <div className="space-y-6">
                        <FormField control={form.control} name="fullPhoto" render={() => (
                            <FormItem><FormLabel>Full-length Photo (Optional)</FormLabel><FormControl><Input type="file" onChange={(e) => handlePhotoChange(e, 'fullPhoto')} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="resume" render={() => (
                            <FormItem><FormLabel>Resume/CV (Optional)</FormLabel><FormControl><Input type="file" onChange={(e) => handlePhotoChange(e, 'resume')} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="workVideo" render={() => (
                            <FormItem><FormLabel>Work Video (Optional)</FormLabel><FormControl><Input type="file" accept="video/*" onChange={(e) => handlePhotoChange(e, 'workVideo')} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                </div>
            </CardContent>
        </Card>

        <div className="flex gap-4">
            <Button type="submit" size="lg">Submit for Verification</Button>
            <Button type="button" variant="outline" size="lg">Save as Draft</Button>
        </div>
      </form>
    </Form>
  );
}

// Component for the status screen
function StatusScreen({ status, submissionDate, rejectionReason }: { status: string, submissionDate?: string, rejectionReason?: string }) {
    const router = useRouter();

    const icons: Record<string, React.ReactNode> = {
        pending: <Clock className="h-16 w-16 text-yellow-500" />,
        rejected: <AlertCircle className="h-16 w-16 text-destructive" />,
        approved: <CheckCircle className="h-16 w-16 text-green-500" />,
    };

    const titles: Record<string, string> = {
        pending: "Profile Under Review",
        rejected: "Verification Rejected",
        approved: "Verification Complete!",
    };

    const descriptions: Record<string, string> = {
        pending: "We're verifying your identity and documents. This usually takes 24–48 hours.",
        rejected: `Reason: ${rejectionReason || 'Please review your uploaded documents and resubmit.'}`,
        approved: "Your profile is approved and visible to recruiters.",
    };

    return (
        <Card className="w-full max-w-lg mx-auto text-center p-8">
            <CardHeader className="items-center">
                <div className="mb-6">{icons[status]}</div>
                <CardTitle className="text-3xl">{titles[status]}</CardTitle>
                <CardDescription className="text-base mt-2">{descriptions[status]}</CardDescription>
            </CardHeader>
            <CardContent>
                {submissionDate && <p className="text-sm text-muted-foreground">Submitted On: {format(new Date(submissionDate), "PPP")}</p>}
            </CardContent>
            <CardFooter className="flex-col gap-4">
                <Button onClick={() => router.push('/job-seeker/dashboard')}>Go to Dashboard</Button>
                 {status === 'rejected' && <Button variant="outline" onClick={() => {/* logic to re-edit */}}>Fix & Resubmit</Button>}
            </CardFooter>
        </Card>
    );
}

// Component for the approved profile view
function ApprovedProfile({ profile }: { profile: SeekerProfile }) {
     const InfoRow = ({ label, value }: { label: string, value: React.ReactNode }) => (
        <div className="flex justify-between py-2 border-b"><span className="text-muted-foreground">{label}</span><span className="font-medium text-right">{value}</span></div>
     );
     
     const seekerId = "JS-183649";

    return (
      <div className="space-y-6">
        <Card className="w-full max-w-4xl mx-auto">
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src="https://placehold.co/100x100.png" />
                            <AvatarFallback>{profile.basics.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-2xl">{profile.basics.name}</CardTitle>
                            <CardDescription>{profile.basics.desiredJobTitle}</CardDescription>
                        </div>
                    </div>
                     <Button>Edit Profile</Button>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                    <div>
                         <h3 className="font-semibold mb-2 flex items-center gap-2"><User className="h-4 w-4" /> Basic Info</h3>
                         <InfoRow label="Name" value={profile.basics.name} />
                         <InfoRow label="Experience" value={`${profile.basics.experienceYears} years`} />
                         <InfoRow label="Preferences" value={profile.basics.locationPreferences} />
                    </div>
                     <div>
                         <h3 className="font-semibold mb-2 flex items-center gap-2"><Briefcase className="h-4 w-4" /> Professional</h3>
                         <InfoRow label="Skills" value={profile.skills.join(', ')} />
                         <InfoRow label="Education" value={profile.education.join(', ')} />
                    </div>
                 </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BadgeInfo /> Unique Identifiers</CardTitle>
            </CardHeader>
            <CardContent>
                 <InfoRow label="Job Seeker ID" value={<Badge variant="outline">{seekerId}</Badge>} />
            </CardContent>
        </Card>
      </div>
    )
}

// Main page component
export default function JobSeekerMyProfilePage() {
  const { seekerProfile, updateSeekerProfile, isProfileComplete } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = (values: z.infer<typeof profileSchema>) => {
    if (!seekerProfile) return;

    const updatedProfile: SeekerProfile = {
      ...seekerProfile,
      basics: {
        ...seekerProfile.basics,
        name: values.fullName,
      },
      preferences: seekerProfile.preferences + ` | DOB: ${values.dob}` + ` | Bio: ${values.bio}`,
      skills: [...seekerProfile.skills, ...(values.languages || [])],
      kycStatus: 'pending',
      kycSubmissionDate: new Date().toISOString(),
    };
    
    updateSeekerProfile(updatedProfile);
    toast({ title: "Profile Submitted!", description: "Your profile is now under review." });
  };
  
  if (!seekerProfile) {
    return <div className="space-y-6"><Skeleton className="h-64 w-full" /><Skeleton className="h-64 w-full" /></div>
  }

  // Use a single source of truth for KYC status
  const kycStatus = seekerProfile.kycStatus || 'not_started';

  if (kycStatus === 'approved') {
     return <ApprovedProfile profile={seekerProfile} />;
  }
  
  if (kycStatus === 'pending' || kycStatus === 'rejected') {
    return <StatusScreen status={kycStatus} submissionDate={seekerProfile.kycSubmissionDate} rejectionReason={seekerProfile.kycRejectionReason} />;
  }

  // Default to showing the form if status is 'not_started' or undefined
  return <ProfileForm seekerProfile={seekerProfile} onSubmit={handleSubmit} />;
}

    
