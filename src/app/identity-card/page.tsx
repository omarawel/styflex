
'use client';

import { useAuth } from '@/context/auth-context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Award, Gem, Star } from 'lucide-react';
import QRCode from 'react-qr-code';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getHomepageImages } from '@/lib/firebase/homepage-service';

function IdentityCardLoader() {
    return (
        <div className="p-4 md:p-8 flex items-center justify-center">
            <div className="w-full max-w-sm">
                <Skeleton className="w-full aspect-[9/16] rounded-2xl" />
            </div>
        </div>
    )
}

export default function IdentityCardPage() {
    const { user, loading } = useAuth();
    const [logoUrl, setLogoUrl] = useState("https://dl.dropboxusercontent.com/scl/fi/iufxmg8xfsptkuw16fgc9/1762879327353.jpg?rlkey=kk0rwpldjdu3dophuue2yrohm&dl=1");
    
    useEffect(() => {
        async function fetchLogo() {
            const settings = await getHomepageImages();
            if (settings?.logo?.images?.[0]?.imgSrc) {
                setLogoUrl(settings.logo.images[0].imgSrc);
            }
        }
        fetchLogo();
    }, []);

    if (loading) {
        return <IdentityCardLoader />;
    }

    if (!user) {
        return (
            <div className="p-4 md:p-8">
                <Card className="max-w-md mx-auto">
                    <CardContent className="p-8 text-center">
                        <h2 className="text-2xl font-bold mb-4">Bitte anmelden</h2>
                        <p className="text-muted-foreground mb-6">Sie müssen angemeldet sein, um Ihren Kundenausweis anzuzeigen.</p>
                        <Button asChild>
                            <Link href="/auth">Anmelden oder registrieren</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    const getPlanIcon = () => {
        switch(user.subscription?.plan) {
            case 'pro': return <Gem className="w-5 h-5 text-white" />;
            case 'premium': return <Star className="w-5 h-5 text-white" />;
            default: return <Award className="w-5 h-5 text-white" />;
        }
    }
    
    const planName = user.subscription?.plan ? user.subscription.plan.charAt(0).toUpperCase() + user.subscription.plan.slice(1) : 'Basic';

    return (
        <div className="p-4 md:p-8 flex items-center justify-center bg-gray-100 dark:bg-gray-900 min-h-screen">
            <div className="w-full max-w-sm bg-primary rounded-2xl shadow-2xl overflow-hidden text-white font-sans">
                <header className="flex items-center gap-3 p-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <Image src={logoUrl} alt="StyFlex Logo" width={32} height={32} className="object-contain" />
                    </div>
                    <div>
                        <h1 className="font-semibold tracking-wider">StyFlex Member</h1>
                    </div>
                </header>

                <main className="px-6 py-4">
                    <div className="mb-6">
                        <p className="text-sm opacity-80">Kunde</p>
                        <p className="text-3xl font-bold">{user.name || user.email}</p>
                    </div>

                     <div className="flex justify-between items-center mb-8">
                        <div>
                            <p className="text-sm opacity-80">Plan</p>
                            <div className="flex items-center gap-2">
                                {getPlanIcon()}
                                <p className="font-semibold text-lg">{planName}</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm opacity-80 text-right">Verbleibend</p>
                            <p className="font-semibold text-lg">{user.subscription?.remainingServices || 0} Leistungen</p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg flex justify-center">
                        {user.uid ? (
                             <QRCode
                                value={user.uid}
                                size={256}
                                fgColor="#000000"
                                bgColor="#FFFFFF"
                                level="L"
                                className="w-full h-auto max-w-[200px]"
                            />
                        ) : <p>QR Code konnte nicht geladen werden</p>}
                    </div>
                    <p className="text-center text-sm opacity-80 mt-2 tracking-widest">{user.uid}</p>
                </main>
                
                 <footer className="bg-destructive text-destructive-foreground text-center py-2">
                    <p className="font-bold text-sm tracking-wider">NUR FÜR MITGLIEDER</p>
                </footer>
            </div>
        </div>
    );
}
