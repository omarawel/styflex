'use client';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, useSidebar } from "@/components/ui/sidebar";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { LogIn, LogOut, Home, Calendar, User, Settings, Users, LineChart, Megaphone, UsersRound, Star, QrCode, CheckCircle, CreditCard, ShoppingBag, ImageIcon, Share2, TestTube2, KeyRound } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";

export function AppSidebar() {
    const { t } = useLanguage();
    const pathname = usePathname();
    const { user, signOut } = useAuth();
    const router = useRouter();
    const [logoUrl, setLogoUrl] = useState("https://dl.dropboxusercontent.com/scl/fi/iufxmg8xfsptkuw16fgc9/1762879327353.jpg?rlkey=kk0rwpldjdu3dophuue2yrohm&dl=1");
    const { setOpenMobile } = useSidebar();

    useEffect(() => {
        async function fetchLogo() {
            const settings = await getHomepageImages();
            if (settings?.logo?.images?.[0]?.imgSrc) {
                setLogoUrl(settings.logo.images[0].imgSrc);
            }
        }
        fetchLogo();
    }, []);

    const handleNavigate = (href: string) => {
        setOpenMobile(false);
        router.push(href);
    };

    const handleSignOut = async () => {
        await signOut();
        setOpenMobile(false);
        router.push('/');
    };

    const customerLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: <Home /> },
        { href: '/bookings', label: 'Termine', icon: <Calendar /> },
        { href: '/identity-card', label: 'Ausweis', icon: <User /> },
    ];
    
    const salonLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: <Home /> },
        { href: '/salon/scanner', label: 'Scanner', icon: <QrCode /> },
        { href: '/bookings', label: 'Termine', icon: <Calendar /> },
        { href: '/clients', label: 'Kunden', icon: <Users /> },
        { href: '/staff', label: 'Mitarbeiter', icon: <UsersRound /> },
        { href: '/analytics', label: 'Analytics', icon: <LineChart /> },
        { href: '/marketing', label: 'Marketing', icon: <Megaphone /> },
        { href: '/settings', label: 'Einstellungen', icon: <Settings /> },
    ];
    
    const adminLinks = [
        { href: '/admin/dashboard', label: 'Dashboard', icon: <Home /> },
        { href: '/admin/users', label: 'Benutzer', icon: <Users /> },
        { href: '/admin/approvals', label: 'Freigaben', icon: <CheckCircle /> },
        { href: '/admin/nfc-orders', label: 'Bestellungen', icon: <CreditCard /> },
        { href: '/admin/products', label: 'Produkte', icon: <ShoppingBag /> },
        { href: '/admin/homepage-images', label: 'Homepage Bilder', icon: <ImageIcon /> },
        { href: '/admin/social-media', label: 'Social Media', icon: <Share2 /> },
        { href: '/admin/mock-salons', label: 'Mock Salons', icon: <TestTube2 /> },
        { href: '/admin/mock-products', label: 'Mock Produkte', icon: <TestTube2 /> },
        { href: '/admin/keys', label: 'API Keys', icon: <KeyRound /> },
    ];

    const guestLinks = t('navLinks').filter((link: { auth: boolean; }) => !link.auth).map((link: { href: string, label: string}) => {
        let icon = <Star />;
        if (link.href.includes('salon')) icon = <Home />;
        if (link.href.includes('shop')) icon = <ShoppingBag />;
        if (link.href.includes('about')) icon = <Users />;
        if (link.href.includes('abos')) icon = <Star />;
        if (link.href.includes('vip')) icon = <Star />;
        return {...link, icon};
    });


    let navLinks;
    if (user?.role === 'salon') {
        navLinks = salonLinks;
    } else if (user?.role === 'admin') {
        navLinks = adminLinks;
    } else if (user) {
        navLinks = customerLinks;
    } else {
        navLinks = guestLinks;
    }

    return (
        <Sidebar>
            <SidebarHeader>
                 <Link href="/" onClick={() => setOpenMobile(false)} className="flex items-center gap-2">
                    <Image src={logoUrl} alt="StyFlex Logo" width={120} height={40} className="h-10 w-auto object-contain" priority />
                 </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {navLinks.map(link => (
                        <SidebarMenuItem key={link.href}>
                            <SidebarMenuButton isActive={pathname === link.href} tooltip={link.label} onClick={() => handleNavigate(link.href)}>
                                {link.icon}
                                <span>{link.label}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                 {user ? (
                    <>
                        <div className="flex items-center gap-2 p-2">
                            <Avatar className="w-8 h-8">
                                <AvatarImage src={user?.photoURL || undefined} />
                                <AvatarFallback>{user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col overflow-hidden">
                                <span className="text-sm font-medium truncate">{user?.name || user?.email}</span>
                                <span className="text-xs text-muted-foreground capitalize">{user?.role}</span>
                            </div>
                        </div>
                         <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={handleSignOut} tooltip="Logout">
                                    <LogOut />
                                    <span>Logout</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </>
                ) : (
                    <SidebarMenu>
                        <SidebarMenuItem>
                           <SidebarMenuButton tooltip="Login" onClick={() => handleNavigate('/auth')}>
                                <LogIn />
                                <span>{t('signIn')}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                )}
            </SidebarFooter>
        </Sidebar>
    );
}
