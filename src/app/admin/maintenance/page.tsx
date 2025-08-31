"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Trash2, DatabaseBackup, Power, AlertTriangle, ShieldAlert, Users } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const maintenanceTasks = [
    { title: "Clear Cache / Reset Queues", description: "Helps when jobs or candidates seem stuck.", icon: <RefreshCw />, action: "Clear Cache" },
    { title: "Rebuild Search Indexes", description: "Forces a refresh of all search data for jobs and candidates.", icon: <RefreshCw />, action: "Rebuild Indexes" },
    { title: "Data Cleanup", description: "Deletes expired job locks (older than 20 days) and orphaned data.", icon: <Trash2 />, action: "Run Cleanup" },
    { title: "Database Backup", description: "Schedule automatic backups or trigger a manual one now.", icon: <DatabaseBackup />, action: "Backup Now" },
];

const userMaintenanceLinks = [
     { title: "Job Seekers", href: "/admin/maintenance/job-seekers", icon: <Users /> },
     { title: "Agents", href: "/admin/maintenance/agents", icon: <Users /> },
     { title: "Sub-Agents", href: "/admin/maintenance/sub-agents", icon: <Users /> },
     { title: "Recruiters", href: "/admin/maintenance/recruiters", icon: <Users /> },
]

export default function MaintenancePage() {
    const { toast } = useToast();
    const router = useRouter();

    const handleActionClick = (action: string) => {
        toast({
            title: "Task Initiated",
            description: `${action} has been started in the background.`
        });
    };
    
    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Platform Maintenance</CardTitle>
                    <CardDescription>Tools for platform housekeeping and performance optimization.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {maintenanceTasks.map(task => (
                        <Card key={task.title}>
                            <CardHeader className="flex flex-row items-start gap-4">
                                <div className="text-primary pt-1">{task.icon}</div>
                                <div>
                                    <h3 className="font-semibold">{task.title}</h3>
                                    <p className="text-sm text-muted-foreground">{task.description}</p>
                                </div>
                            </CardHeader>
                            <CardFooter>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="outline" className="w-full">
                                            {task.action}
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action ({task.action}) can affect platform performance and is irreversible.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleActionClick(task.action)}>
                                                Confirm
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </CardFooter>
                        </Card>
                    ))}
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>User Maintenance</CardTitle>
                    <CardDescription>Access maintenance options specific to each user role.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {userMaintenanceLinks.map(link => (
                         <Button key={link.title} variant="outline" size="lg" className="h-20" onClick={() => router.push(link.href)}>
                            {link.icon} {link.title}
                        </Button>
                    ))}
                </CardContent>
            </Card>

            <Card className="border-destructive">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive"><AlertTriangle /> Danger Zone</CardTitle>
                    <CardDescription>Actions in this zone can have significant consequences.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap items-center justify-between p-4 rounded-lg bg-destructive/5">
                        <div>
                            <h4 className="font-semibold">Maintenance Mode</h4>
                            <p className="text-sm text-muted-foreground">Put the entire platform into maintenance mode. Only admins will be able to log in.</p>
                        </div>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                 <Button variant="destructive"><Power className="mr-2" /> Toggle Maintenance Mode</Button>
                            </AlertDialogTrigger>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Toggle Maintenance Mode?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                       This will make the site unavailable for all non-admin users. You can provide a custom message.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleActionClick("Maintenance Mode")}>
                                        Confirm
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
