
'use client';

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Home, Bell } from "lucide-react";

export function SalonWelcomeHeader() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const salonName = (user as any)?.salonName;
  const username = salonName || (user?.email ? user.email.split('@')[0] : 'Owner');
  const capitalizedUsername = username.charAt(0).toUpperCase() + username.slice(1);

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Willkommen, {capitalizedUsername}!</h1>
        <p className="text-muted-foreground">Hier ist die heutige Übersicht für Ihren Salon.</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <Button asChild variant="outline">
            <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Homepage ansehen
            </Link>
        </Button>
        <Button asChild variant="outline" size="icon">
           <Link href="/notifications">
            <Bell className="h-4 w-4"/>
            <span className="sr-only">Benachrichtigungen</span>
           </Link>
        </Button>
        <Button variant="outline" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
        </Button>
      </div>
    </div>
  );
}
