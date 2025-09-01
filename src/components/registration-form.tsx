
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from 'next/link';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAuth, type UserRole } from "@/hooks/use-auth";
import { useTranslation } from "./i18n-provider";
import { ALL_COUNTRY_CODES } from "@/lib/constants";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const formSchema = z.object({
  userId: z.string().min(3, "User ID must be at least 3 characters."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  countryCode: z.string().min(1, "Country code is required."),
  phone: z.string().min(5, "Phone number is required."),
  otp: z.string().optional(),
});

export function RegistrationForm() {
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();

  const [step, setStep] = useState<'register' | 'verify'>('register');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: "",
      password: "",
      countryCode: "+91",
      phone: "",
      otp: "",
    },
  });

  const handleRegistrationSubmit = (values: z.infer<typeof formSchema>) => {
    // This is a simulation. We just switch to the OTP step.
    setStep('verify');
    toast({
      title: "Verification Required",
      description: "A simulated OTP has been sent to your phone.",
    });
  };

  const handleOtpChange = (otp: string) => {
    form.setValue("otp", otp);
    if (otp.length === 6) {
      // Simulate successful verification and login
      const values = form.getValues();
      const role: UserRole = values.countryCode === '+91' ? 'unselected' : 'recruiter';
      
      login({
        id: values.userId,
        password: values.password,
        phone: values.phone,
        countryCode: values.countryCode,
        role: role
      }, role);
      
      toast({
        title: t('register_toast_success_title'),
        description: t('register_toast_success_description'),
      });

      const homePath = role === "unselected" ? "/job-seeker/home" : "/recruiter/welcome";
      router.push(homePath);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">{step === 'register' ? t('register_title') : 'OTP Verification'}</CardTitle>
        <CardDescription>{step === 'register' ? t('register_subtitle') : 'Enter the 6-digit code we have sent to your mobile number to continue.'}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleRegistrationSubmit)} className="space-y-4">
            {step === 'register' ? (
                <>
                    <FormField
                        control={form.control}
                        name="userId"
                        render={({ field }) => (
                        <FormItem><FormLabel>{t('register_userId_label')}</FormLabel><FormControl><Input placeholder={t('register_userId_placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                        <FormItem><FormLabel>{t('register_password_label')}</FormLabel><FormControl><Input type="password" placeholder="********" {...field} /></FormControl><FormMessage /></FormItem>
                        )}
                    />
                    <div className="flex gap-2">
                        <FormField
                            control={form.control}
                            name="countryCode"
                            render={({ field }) => (
                                <FormItem className="w-1/3">
                                    <FormLabel>{t('login_countryCode')}</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {ALL_COUNTRY_CODES.map(c => <SelectItem key={c.value} value={c.value}>{c.value}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem className="flex-1">
                                    <FormLabel>{t('login_phone')}</FormLabel>
                                    <FormControl>
                                        <Input type="tel" placeholder="e.g. 8055873233" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <Button type="submit" className="w-full">
                        {t('register_button')}
                    </Button>
                </>
            ) : (
                 <FormField
                    control={form.control}
                    name="otp"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Verification Code</FormLabel>
                        <FormControl>
                            <Input 
                                {...field}
                                type="password"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                autoComplete="one-time-code"
                                placeholder="Enter 6-digit code" 
                                maxLength={6} 
                                onChange={(e) => handleOtpChange(e.target.value)}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            )}
          </form>
        </Form>
      </CardContent>
       <CardFooter className="flex-col gap-2 text-center">
            <p className="text-sm text-muted-foreground">
                {t('register_login_prompt')} <Link href="/" className="underline text-primary">{t('register_login_link')}</Link>
            </p>
      </CardFooter>
    </Card>
  );
}
