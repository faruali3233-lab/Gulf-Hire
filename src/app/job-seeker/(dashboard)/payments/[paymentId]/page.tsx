
"use client";

import { useRouter, useParams } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, QrCode } from "lucide-react";
import Image from "next/image";

const mockPaymentDetails: { [key: string]: { title: string; amount: string; description: string } } = {
    "1": { title: "Interest Fee", amount: "₹200", description: "For Job: Household Cook" },
    "2": { title: "Phase-1 Payment", amount: "₹50,000", description: "For Job: Heavy Duty Driver" },
    "3": { title: "Final Payment", amount: "₹70,000", description: "For Job: Heavy Duty Driver" },
};

export default function JobSeekerMakePaymentPage() {
    const router = useRouter();
    const params = useParams();
    const paymentId = params.paymentId as string;
    
    const paymentDetails = mockPaymentDetails[paymentId];

    if (!paymentDetails) {
        return (
            <div className="flex items-center justify-center h-full">
                <p>Payment details not found.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <Button variant="outline" onClick={() => router.back()} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Payments
            </Button>

            <Card className="max-w-md mx-auto">
                <CardHeader className="text-center">
                    <CardTitle>Scan to Pay</CardTitle>
                    <CardDescription>Use any UPI app to scan the QR code and complete the payment.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-6">
                    <div className="p-4 bg-white rounded-lg border">
                        <Image
                            src="https://placehold.co/256x256.png?text=QR+Code"
                            alt="QR Code for payment"
                            width={256}
                            height={256}
                            data-ai-hint="QR code"
                        />
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-muted-foreground">Amount to Pay</p>
                        <p className="text-4xl font-bold">{paymentDetails.amount}</p>
                        <p className="text-sm text-muted-foreground mt-1">{paymentDetails.description}</p>
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-4">
                    <Button className="w-full">I have paid</Button>
                    <p className="text-xs text-muted-foreground text-center">
                        After payment, it may take a few minutes for the status to update. If you face any issues, please contact support.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
