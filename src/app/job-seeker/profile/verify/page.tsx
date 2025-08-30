
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useAuth, type SeekerProfile } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

const verificationSchema = z.object({
  passport: z.any().refine(files => files?.length > 0, "Passport copy is required."),
  aadhaar: z.any().refine(files => files?.length > 0, "Aadhaar copy is required."),
});

export default function JobSeekerVerificationPage() {
  const { seekerProfile, updateSeekerProfile } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof verificationSchema>>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      passport: undefined,
      aadhaar: undefined,
    },
  });

  const onSubmit = (values: z.infer<typeof verificationSchema>) => {
    if (!seekerProfile) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Profile not found. Please log in again.",
        });
        return;
    }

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
    router.push('/job-seeker/review');
  };
  
  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
            <CardTitle>Identity Verification</CardTitle>
            <CardDescription>Upload your documents to complete verification. This is required to apply for jobs.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                
                <Alert>
                    <ShieldCheck className="h-4 w-4" />
                    <AlertTitle>Secure & Confidential</AlertTitle>
                    <AlertDescription>
                        Your documents are encrypted and only shared with verified recruiters after you apply for a job.
                    </AlertDescription>
                </Alert>

                <FormField
                    control={form.control}
                    name="passport"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Passport Copy *</FormLabel>
                        <FormControl>
                        <Input type="file" onChange={(e) => field.onChange(e.target.files)} />
                        </FormControl>
                        <FormDescription>Upload a clear copy of your passport (first and last page).</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="aadhaar"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Aadhaar Card Copy *</FormLabel>
                        <FormControl>
                        <Input type="file" onChange={(e) => field.onChange(e.target.files)} />
                        </FormControl>
                         <FormDescription>Upload a clear copy of your Aadhaar card (front and back).</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <p className="text-xs text-muted-foreground">
                    By submitting, you confirm you have read and agree to our{' '}
                    <Link href="/terms" className="underline">Terms of Service</Link>.
                </p>

                <div className="flex gap-4">
                    <Button type="submit" size="lg">Submit for Verification</Button>
                     <Button type="button" variant="outline" size="lg" onClick={() => router.back()}>Cancel</Button>
                </div>
            </form>
            </Form>
        </CardContent>
        </Card>
    </div>
  );
}
