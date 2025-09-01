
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

const formSchema = z.object({
  userId: z.string().min(3, "User ID must be at least 3 characters."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export function RegistrationForm() {
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    // This is a mock registration. In a real app, you would have a registration endpoint.
    const role: UserRole = values.userId.toLowerCase().includes('recruiter') ? 'recruiter' : 'jobSeeker';

    login({
        id: values.userId,
        password: values.password,
        phone: '1234567890', // mock phone
        countryCode: '+91', // mock country code
    }, role);
    
    toast({
      title: t('register_toast_success_title'),
      description: t('register_toast_success_description'),
    });
    
    const homePath = role === "jobSeeker" ? "/job-seeker/home" : "/recruiter/welcome";
    router.push(homePath);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">{t('register_title')}</CardTitle>
        <CardDescription>{t('register_subtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
            
            <Button type="submit" className="w-full">
                {t('register_button')}
            </Button>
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
