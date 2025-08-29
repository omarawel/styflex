
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { getSettings, updateSettings, type SocialLinks } from "@/lib/firebase/settings-service";
import { Skeleton } from "@/components/ui/skeleton";
import React, { useEffect, useState } from "react";
import { Facebook, Github, Instagram, Twitter, Youtube } from "lucide-react";

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.01-1.58-.01-3.18-.01-4.75-.25 0-.51 0-.78 0s-.52 0-.78 0v14.96c-1.56 0-3.11-.01-4.67 0v-4.67c.94-.01 1.88-.01 2.82 0V4.44c-1.39.73-2.54 1.86-3.32 3.16-1.04 1.73-1.46 3.7-1.3 5.75-.02-1.03.37-2.09 1.13-2.88.69-.73 1.63-1.16 2.62-1.25v4.65c-1.44.02-2.88.02-4.32.02V9.58c1.23-.01 2.45-.02 3.68-.02.04-1.12.56-2.22 1.39-3.03.83-.82 1.94-1.28 3.07-1.4v-4.1c-1.89.13-3.75.87-5.18 2.05-1.44 1.18-2.41 2.8-2.73 4.65C2.19 14.1.95 21.25 5.56 23.36c4.61 2.11 10.27-.63 12.01-5.18.25-1.08.3-2.2.3-3.33V.02h-5.22Z"/>
    </svg>
);


function SocialMediaPageLoader() {
    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    {[...Array(6)].map((_, i) => (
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
        x: '',
        github: '',
        tiktok: '',
        youtube: '',
    });
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        async function loadLinks() {
            setLoading(true);
            const settings = await getSettings();
            if (settings?.socialLinks) {
                setLinks(prev => ({...prev, ...settings.socialLinks}));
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
                        <Label htmlFor="x" className="flex items-center gap-2"><Twitter className="w-4 h-4" /> X (ehemals Twitter) URL</Label>
                        <Input id="x" value={links.x} onChange={handleInputChange} placeholder="https://x.com/ihrprofil" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="tiktok" className="flex items-center gap-2"><TikTokIcon className="w-4 h-4" /> TikTok URL</Label>
                        <Input id="tiktok" value={links.tiktok} onChange={handleInputChange} placeholder="https://tiktok.com/@ihrprofil" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="youtube" className="flex items-center gap-2"><Youtube className="w-4 h-4" /> YouTube URL</Label>
                        <Input id="youtube" value={links.youtube} onChange={handleInputChange} placeholder="https://youtube.com/c/ihrkanal" />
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
