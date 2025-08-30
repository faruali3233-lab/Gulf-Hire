
"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { X, Building, User } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

const benefitOptions = ["Visa", "Food", "Accommodation", "Transport", "Overtime"];
const companyRoleCategories = ["Technician", "Skilled Worker", "Office Staff", "Hospitality", "Construction"];

const commonSchema = {
  title: z.string().min(5, "Job title must be at least 5 characters."),
  city: z.string().min(2, "City is required."),
  quota: z.coerce.number().int().min(1, "Quota must be at least 1."),
  shift: z.enum(["Day", "Night", "Rotational"]),
  requirements: z.string().min(10, "Please provide some basic requirements."),
  benefits: z.array(z.string()),
}

const companyJobSchema = z.object({
  jobType: z.literal("company"),
  ...commonSchema,
  role: z.string().min(1, "Please select a role category."),
  salaryMin: z.coerce.number().min(0, "Minimum salary must be positive."),
  salaryMax: z.coerce.number().min(0, "Maximum salary must be positive."),
  salaryCurrency: z.string().default("SAR"),
  responsibilities: z.array(z.object({ value: z.string() })).optional(),
});

const personalJobSchema = z.object({
  jobType: z.literal("personal"),
  ...commonSchema,
  salary: z.coerce.number().min(1, "Salary is required."),
  salaryCurrency: z.string().default("SAR"),
});

const jobSchema = z.discriminatedUnion("jobType", [companyJobSchema, personalJobSchema]);

type JobFormValues = z.infer<typeof jobSchema>;

interface RecruiterJobFormProps {
    mode: 'create' | 'edit';
    jobId?: string;
}

export function RecruiterJobForm({ mode, jobId }: RecruiterJobFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const isEditMode = mode === 'edit';
  const initialJobType = searchParams.get('type') === 'personal' ? 'personal' : 'company';
  
  const [jobType, setJobType] = useState<'company' | 'personal'>(initialJobType);
  
  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: isEditMode 
      ? (jobType === 'company' 
          ? { jobType: 'company', title: 'Heavy Duty Driver', role: 'Skilled Worker', city: 'Dubai', quota: 5, salaryMin: 4000, salaryMax: 5000, salaryCurrency: 'AED', shift: 'Day', requirements: '5+ years experience with GCC license.', benefits: ['Visa', 'Accommodation'], responsibilities: [{ value: 'Operate heavy vehicles' }] }
          : { jobType: 'personal', title: 'Household Cook', city: 'Riyadh', quota: 1, salary: 3000, salaryCurrency: 'SAR', shift: 'Day', requirements: 'Experience with local cuisine.', benefits: ['Food', 'Accommodation'] })
      : (jobType === 'company' 
          ? { jobType: 'company', benefits: [], responsibilities: [{ value: "" }] } 
          : { jobType: 'personal', benefits: [] }),
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "responsibilities" as 'responsibilities',
  });

  const handleJobTypeChange = (type: 'company' | 'personal') => {
    if (!type || isEditMode) return;
    setJobType(type);
    form.reset(type === 'company' 
      ? { jobType: 'company', benefits: [], responsibilities: [{ value: "" }] } 
      : { jobType: 'personal', benefits: [] }
    );
  };
  
  const onSubmit = (values: JobFormValues) => {
    console.log(values);
    toast({
      title: isEditMode ? "Job Updated Successfully!" : "Job Posted Successfully!",
      description: `The job "${values.title}" is now ${isEditMode ? 'updated' : 'live'}.`,
    });
    router.push('/recruiter/jobs');
  };

  const pageTitle = isEditMode ? "Edit Job" : "Create a Job Posting";
  const pageDescription = isEditMode ? "Update the details for your job opening." : "Select the job type and provide details for your listing.";


  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

            <Card>
                <CardHeader>
                    <CardTitle>{pageTitle}</CardTitle>
                    <CardDescription>{pageDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ToggleGroup 
                        type="single" 
                        value={jobType} 
                        onValueChange={handleJobTypeChange} 
                        disabled={isEditMode}
                        className="w-full grid grid-cols-2"
                    >
                        <ToggleGroupItem 
                            value="company" 
                            className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground rounded-r-none"
                        >
                            <Building className="mr-2" />
                            Company Job
                        </ToggleGroupItem>
                        <ToggleGroupItem 
                            value="personal" 
                            className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground rounded-l-none"
                        >
                            <User className="mr-2" />
                            Personal Job
                        </ToggleGroupItem>
                    </ToggleGroup>
                </CardContent>
            </Card>

            {/* Basic Info Card */}
            <Card>
            <CardHeader>
                <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input placeholder="e.g., Heavy Duty Driver" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                {jobType === 'company' && (
                <FormField control={form.control} name="role" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Role Category</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a role category" /></SelectTrigger></FormControl>
                        <SelectContent>{companyRoleCategories.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="city" render={({ field }) => (
                        <FormItem><FormLabel>City</FormLabel><FormControl><Input placeholder="e.g., Riyadh" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="quota" render={({ field }) => (
                        <FormItem><FormLabel>Hiring Quota</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormDescription>How many candidates do you need?</FormDescription><FormMessage /></FormItem>
                    )} />
                </div>
            </CardContent>
            </Card>

            {/* Salary & Shift Card */}
            <Card>
                <CardHeader>
                    <CardTitle>Salary & Shift</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className={cn("grid grid-cols-1 gap-6", jobType === 'company' ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
                        {jobType === 'company' ? (
                            <>
                                <FormField control={form.control} name="salaryMin" render={({ field }) => (
                                    <FormItem><FormLabel>Minimum Salary</FormLabel><FormControl><Input type="number" placeholder="3000" {...field} disabled={isEditMode} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="salaryMax" render={({ field }) => (
                                    <FormItem><FormLabel>Maximum Salary</FormLabel><FormControl><Input type="number" placeholder="4500" {...field} disabled={isEditMode} /></FormControl><FormMessage /></FormItem>
                                )} />
                            </>
                        ) : (
                            <FormField control={form.control} name="salary" render={({ field }) => (
                                <FormItem><FormLabel>Salary</FormLabel><FormControl><Input type="number" placeholder="3500" {...field} disabled={isEditMode} /></FormControl><FormMessage /></FormItem>
                            )} />
                        )}
                        <FormField control={form.control} name="salaryCurrency" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Currency</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value} disabled={isEditMode}>
                                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="SAR">SAR</SelectItem>
                                        <SelectItem value="AED">AED</SelectItem>
                                        <SelectItem value="QAR">QAR</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    {isEditMode && <FormDescription>Salary cannot be edited. Please create a new job to change the salary.</FormDescription>}

                    <FormField control={form.control} name="shift" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Work Shift</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="Day">Day Shift</SelectItem>
                                    <SelectItem value="Night">Night Shift</SelectItem>
                                    <SelectItem value="Rotational">Rotational</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                </CardContent>
            </Card>

            {/* Details & Benefits Card */}
            <Card>
                <CardHeader>
                    <CardTitle>Details & Benefits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField control={form.control} name="requirements" render={({ field }) => (
                        <FormItem><FormLabel>Requirements</FormLabel><FormControl><Textarea rows={5} placeholder="Describe the ideal candidate's experience, skills, and qualifications." {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    
                    {jobType === 'company' && (
                        <FormField
                            control={form.control}
                            name="responsibilities"
                            render={() => (
                            <FormItem>
                                <FormLabel>Key Responsibilities (Optional)</FormLabel>
                                {fields.map((field, index) => (
                                <FormField
                                    key={field.id}
                                    control={form.control}
                                    name={`responsibilities.${index}.value`}
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                        <div className="flex items-center gap-2">
                                            <Input {...field} placeholder={`Responsibility #${index + 1}`} />
                                            <Button type="button" variant="outline" size="icon" onClick={() => remove(index)}>
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                ))}
                                <Button type="button" variant="outline" size="sm" onClick={() => append({ value: "" })}>
                                    Add Responsibility
                                </Button>
                            </FormItem>
                            )}
                        />
                    )}

                    <FormField control={form.control} name="benefits" render={() => (
                        <FormItem>
                            <FormLabel>Benefits</FormLabel>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {benefitOptions.map(item => (
                                <FormField
                                key={item}
                                control={form.control}
                                name="benefits"
                                render={({ field }) => (
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl>
                                        <Checkbox
                                        checked={field.value?.includes(item)}
                                        onCheckedChange={checked => {
                                            return checked
                                            ? field.onChange([...(field.value || []), item])
                                            : field.onChange((field.value || [])?.filter(value => value !== item))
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
                <CardFooter className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                    <Button type="submit">{isEditMode ? 'Save Changes' : 'Post Job'}</Button>
                </CardFooter>
            </Card>
        </form>
        </Form>
    </div>
  );
}
