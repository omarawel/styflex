
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import { useToast } from "@/hooks/use-toast";
import { submitFeatureRequest } from "@/lib/firebase/feature-request-service";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function FeatureRequestPage() {
    const { user } = useAuth();
    const [section, setSection] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !section) {
            toast({
                title: "Fehlende Informationen",
                description: "Bitte wählen Sie eine Sektion aus.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);
        try {
            await submitFeatureRequest({
                salonId: user.uid,
                salonName: user.salonName || user.email,
                section,
                message,
            });
            toast({
                title: "Anfrage gesendet!",
                description: "Ihre Anfrage wurde an das Admin-Team zur Überprüfung gesendet.",
            });
            router.push('/dashboard');
        } catch (error) {
            toast({
                title: "Fehler",
                description: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };
    
    if (!user || user.role !== 'salon') {
        return (
            <div className="p-4 md:p-8">
                <Card className="max-w-2xl mx-auto">
                    <CardHeader>
                        <CardTitle>Zugriff verweigert</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Diese Seite ist nur für Salon-Partner zugänglich.</p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Auf der Startseite erscheinen</CardTitle>
                    <CardDescription>
                        Bewerben Sie sich, um Ihren Salon in einer unserer prominenten Sektionen auf der Startseite zu präsentieren und Ihre Sichtbarkeit zu erhöhen.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="section">Gewünschte Sektion</Label>
                             <Select onValueChange={setSection} value={section} required>
                                <SelectTrigger id="section">
                                    <SelectValue placeholder="Wählen Sie eine Sektion..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="featured_salons">Unsere Top Salons</SelectItem>
                                    <SelectItem value="new_on_styflex">Neu bei Styflex</SelectItem>
                                    <SelectItem value="trending">Trending</SelectItem>
                                    <SelectItem value="premier_salons">Premier Salons</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Nachricht an den Admin (optional)</Label>
                            <Textarea
                                id="message"
                                placeholder="Warum sollte Ihr Salon gefeatured werden?..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? 'Wird gesendet...' : 'Anfrage senden'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}

    
    