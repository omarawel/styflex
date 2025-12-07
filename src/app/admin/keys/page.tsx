
'use client';

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { getSettings, updateSettings, type ApiKeys } from "@/lib/firebase/settings-service";
import { Skeleton } from "@/components/ui/skeleton";
import { Eye, EyeOff } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";

function ApiKeysPageLoader() {
    return (
        <div className="p-4 md:p-8">
            <AdminHeader />
            <Card className="mt-8 max-w-4xl mx-auto">
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-8">
                    {[...Array(4)].map((_, i) => (
                         <div key={i} className="space-y-2">
                            <Skeleton className="h-4 w-1/4" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-3 w-1/2" />
                        </div>
                    ))}
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-10 w-32" />
                </CardFooter>
            </Card>
        </div>
    )
}

function KeyInput({ id, label, description, value, onChange, isVisible, onToggleVisibility }: { id: keyof ApiKeys, label: string, description: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, isVisible: boolean, onToggleVisibility: () => void }) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>
            <div className="relative">
                <Input 
                    id={id} 
                    value={value} 
                    onChange={onChange}
                    type={isVisible ? 'text' : 'password'}
                    className="pr-10"
                />
                <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground" onClick={onToggleVisibility}>
                    {isVisible ? <EyeOff /> : <Eye />}
                </Button>
            </div>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    )
}

export default function AdminApiKeysPage() {
    const [keys, setKeys] = useState<ApiKeys>({
        stripeSecretKey: '',
        stripeWebhookSecret: '',
        vapidPublicKey: '',
        vapidPrivateKey: '',
    });
    const [visibleKeys, setVisibleKeys] = useState<Record<keyof ApiKeys, boolean>>({
        stripeSecretKey: false,
        stripeWebhookSecret: false,
        vapidPublicKey: false,
        vapidPrivateKey: false,
    });
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        async function loadKeys() {
            setLoading(true);
            const settings = await getSettings();
            if (settings?.apiKeys) {
                setKeys(prev => ({...prev, ...settings.apiKeys}));
            }
            setLoading(false);
        }
        loadKeys();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setKeys(prev => ({ ...prev, [id]: value }));
    };

    const toggleVisibility = (key: keyof ApiKeys) => {
        setVisibleKeys(prev => ({...prev, [key]: !prev[key]}));
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateSettings({ apiKeys: keys });
            toast({
                title: "Gespeichert!",
                description: "Ihre API-Schlüssel wurden erfolgreich aktualisiert.",
            });
        } catch (error) {
            toast({
                title: "Fehler",
                description: "Die Schlüssel konnten nicht gespeichert werden.",
                variant: "destructive",
            });
            console.error("Failed to save API keys:", error);
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) {
        return <ApiKeysPageLoader />;
    }

    return (
        <div className="p-4 md:p-8">
            <AdminHeader />
            <Card className="mt-8 max-w-4xl mx-auto">
                <CardHeader>
                    <CardTitle>API-Schlüssel verwalten</CardTitle>
                    <CardDescription>
                        Verwalten Sie hier Ihre geheimen Schlüssel für Dienste wie Stripe und Firebase Cloud Messaging. Diese Schlüssel sind sicher gespeichert und werden nicht im Frontend-Code offengelegt.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                   <KeyInput 
                        id="stripeSecretKey"
                        label="Stripe Secret Key"
                        description="Ihr 'Secret Key' von Stripe."
                        value={keys.stripeSecretKey || ''}
                        onChange={handleInputChange}
                        isVisible={visibleKeys.stripeSecretKey}
                        onToggleVisibility={() => toggleVisibility('stripeSecretKey')}
                   />
                    <KeyInput 
                        id="stripeWebhookSecret"
                        label="Stripe Webhook Secret"
                        description="Ihr 'Signing Secret' für den Webhook-Endpunkt."
                        value={keys.stripeWebhookSecret || ''}
                        onChange={handleInputChange}
                        isVisible={visibleKeys.stripeWebhookSecret}
                        onToggleVisibility={() => toggleVisibility('stripeWebhookSecret')}
                   />
                    <KeyInput 
                        id="vapidPublicKey"
                        label="VAPID Public Key"
                        description="Ihr öffentlicher VAPID-Schlüssel für Push-Benachrichtigungen."
                        value={keys.vapidPublicKey || ''}
                        onChange={handleInputChange}
                        isVisible={visibleKeys.vapidPublicKey}
                        onToggleVisibility={() => toggleVisibility('vapidPublicKey')}
                   />
                    <KeyInput 
                        id="vapidPrivateKey"
                        label="VAPID Private Key"
                        description="Ihr privater VAPID-Schlüssel für Push-Benachrichtigungen."
                        value={keys.vapidPrivateKey || ''}
                        onChange={handleInputChange}
                        isVisible={visibleKeys.vapidPrivateKey}
                        onToggleVisibility={() => toggleVisibility('vapidPrivateKey')}
                   />
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? 'Wird gespeichert...' : 'Schlüssel speichern'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
