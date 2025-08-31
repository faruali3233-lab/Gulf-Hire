
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useAuth, type SubAgentProfile } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { UploadCloud, ShieldCheck } from "lucide-react";
import { Checkbox } from "./ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";


const subAgentProfileSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  email: z.string().email("A valid email is required."),
  profilePhoto: z.any().optional(),
  aadhaar: z.any().refine(files => files?.length > 0, "Aadhaar copy is required."),
  referringAgentId: z.string().min(1, "Referring agent is required."),
  complianceCheckbox: z.boolean().refine((val) => val === true, "You must agree to the terms."),
});

export function SubAgentProfileForm() {
  const { user, updateSubAgentProfile } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const form = useForm<z.infer<typeof subAgentProfileSchema>>({
    resolver: zodResolver(subAgentProfileSchema),
    defaultValues: {
      fullName: "",
      email: "",
      profilePhoto: undefined,
      aadhaar: undefined,
      referringAgentId: "",
      complianceCheckbox: false,
    },
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        form.setError("profilePhoto", { message: "File must be under 5MB" });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        form.setValue("profilePhoto", e.target.files);
        form.clearErrors("profilePhoto");
      };
      reader.readAsDataURL(file);
    }
  };
  
  const onSubmit = (values: z.infer<typeof subAgentProfileSchema>) => {
    const profileData: SubAgentProfile = {
      ...values,
      phone: user?.phone || '',
      countryCode: user?.countryCode || '',
      profilePhotoUrl: photoPreview || "",
      aadhaarUrl: "file_provided", // Placeholder
      name: values.fullName,
    };
    
    updateSubAgentProfile(profileData);
    toast({
      title: "Sub-Agent Profile Saved!",
      description: "You can now access your sub-agent dashboard.",
    });
    router.push('/job-seeker/sub-agent/dashboard');
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Complete Your Sub-Agent Profile</CardTitle>
        <CardDescription>Provide these details to get verified and start referring candidates under your agent.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
            
            <div className="space-y-6">
                <h3 className="text-lg font-medium border-b pb-2">Personal & Referral Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 items-start">
                    <FormField control={form.control} name="profilePhoto" render={({ field }) => (
                      <FormItem className="flex flex-col items-center">
                        <FormLabel htmlFor="photo-upload" className="cursor-pointer">
                           Profile Photo <span className="text-destructive">*</span>
                           <Avatar className="h-32 w-32 mt-2">
                            <AvatarImage src={photoPreview || undefined} alt="Profile photo preview" />
                            <AvatarFallback className="bg-muted">
                               <div className="flex flex-col items-center justify-center text-muted-foreground">
                                <UploadCloud className="h-8 w-8" />
                                <span>Upload</span>
                               </div>
                            </AvatarFallback>
                          </Avatar>
                        </FormLabel>
                        <FormControl>
                           <Input id="photo-upload" type="file" className="hidden" accept=".jpg,.jpeg,.png" onChange={handlePhotoChange} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <div className="space-y-6">
                        <FormField control={form.control} name="fullName" render={({ field }) => (
                            <FormItem><FormLabel>Full Name <span className="text-destructive">*</span></FormLabel><FormControl><Input placeholder="Enter your full name" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem><FormLabel>Email Address <span className="text-destructive">*</span></FormLabel><FormControl><Input type="email" placeholder="your@email.com" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                     <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <Input disabled value={`${user?.countryCode} ${user?.phone}`} />
                        <FormDescription>Auto-filled from your login information.</FormDescription>
                    </FormItem>
                     <FormField control={form.control} name="aadhaar" render={({ field }) => (
                        <FormItem><FormLabel>Aadhaar Card Upload <span className="text-destructive">*</span></FormLabel><FormControl><Input type="file" onChange={(e) => field.onChange(e.target.files)} /></FormControl><FormDescription>PDF or image of front and back.</FormDescription><FormMessage /></FormItem>
                     )} />

                    <FormField control={form.control} name="referringAgentId" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>Referring Agent ID <span className="text-destructive">*</span></FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select the agent who referred you" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="AG-482913">Sanjay Patel (AG-482913)</SelectItem>
                                <SelectItem value="AG-582914">Amit Kumar (AG-582914)</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormDescription>This is mandatory to link your profile correctly.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )} />
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-lg font-medium border-b pb-2">Verification & Compliance</h3>
                 <Alert>
                    <ShieldCheck className="h-4 w-4" />
                    <AlertTitle>Platform Agreement</AlertTitle>
                    <AlertDescription>
                       By submitting your profile, you agree to work under the compliance rules set by your referring agent and GulfHired.
                    </AlertDescription>
                </Alert>

                 <FormField control={form.control} name="complianceCheckbox" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none">
                        <FormLabel>Agreement <span className="text-destructive">*</span></FormLabel>
                        <FormDescription>I have read and agree to the <Link href="/terms" className="underline">Terms of Service</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</FormDescription>
                        <FormMessage />
                        </div>
                    </FormItem>
                 )} />
            </div>

            <Button type="submit" size="lg">Submit for Verification</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
