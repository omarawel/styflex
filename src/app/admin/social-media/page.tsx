
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { getSettings, updateSettings, type SocialLinks } from "@/lib/firebase/settings-service";
import { Skeleton } from "@/components/ui/skeleton";
import React, { useEffect, useState } from "react";
import { Facebook, Github, Instagram, Twitter } from "lucide-react";

function SocialMediaPageLoader() {
    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    {[...Array(4)].map((_, i) => (
                         <div key={i} className="space-y-2">
                            <Skeleton className="h-4 w-1/4" />
                            <Skeleton className="h-10 w-full" />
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

export default function AdminSocialMediaPage() {
    const [links, setLinks] = useState<SocialLinks>({
        facebook: '',
        instagram: '',
        twitter: '',
        github: '',
    });
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        async function loadLinks() {
            setLoading(true);
            const settings = await getSettings();
            if (settings?.socialLinks) {
                setLinks(settings.socialLinks);
            }
            setLoading(false);
        }
        loadLinks();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setLinks(prev => ({ ...prev, [id]: value }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateSettings({ socialLinks: links });
            toast({
                title: "Gespeichert!",
                description: "Ihre Social-Media-Links wurden erfolgreich aktualisiert.",
            });
        } catch (error) {
            toast({
                title: "Fehler",
                description: "Die Links konnten nicht gespeichert werden.",
                variant: "destructive",
            });
            console.error("Failed to save social links:", error);
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) {
        return <SocialMediaPageLoader />;
    }

    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Social-Media-Links verwalten</CardTitle>
                    <CardDescription>
                        Fügen Sie hier die Links zu Ihren Social-Media-Profilen hinzu. Diese werden im Footer der Webseite angezeigt.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="facebook" className="flex items-center gap-2"><Facebook className="w-4 h-4" /> Facebook URL</Label>
                        <Input id="facebook" value={links.facebook} onChange={handleInputChange} placeholder="https://facebook.com/ihrprofil" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="instagram" className="flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram URL</Label>
                        <Input id="instagram" value={links.instagram} onChange={handleInputChange} placeholder="https://instagram.com/ihrprofil" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="twitter" className="flex items-center gap-2"><Twitter className="w-4 h-4" /> Twitter URL</Label>
                        <Input id="twitter" value={links.twitter} onChange={handleInputChange} placeholder="https://twitter.com/ihrprofil" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="github" className="flex items-center gap-2"><Github className="w-4 h-4" /> GitHub URL</Label>
                        <Input id="github" value={links.github} onChange={handleInputChange} placeholder="https://github.com/ihrprofil" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? 'Wird gespeichert...' : 'Änderungen speichern'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
