
'use client';

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Home, Gem, User } from "lucide-react";
import { Badge } from "../ui/badge";

export function WelcomeHeader() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const username = user?.name || user?.email?.split('@')[0] || 'Alex';
  const capitalizedUsername = username.charAt(0).toUpperCase() + username.slice(1);

  const subscription = user?.subscription;

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Willkommen zurück, {capitalizedUsername}!</h1>
        <div className="flex items-center gap-2 mt-2">
            <p className="text-muted-foreground">Dein aktueller Plan:</p>
            {subscription ? (
                <Badge variant="secondary" className="gap-2">
                    <Gem className="h-3 w-3" />
                    <span className="capitalize">{subscription.plan}</span>
                    <span>({subscription.remainingServices} Leistungen übrig)</span>
                </Badge>
            ) : (
                <Badge variant="outline">Kein aktives Abo</Badge>
            )}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <Button asChild>
          <Link href="/#salons">Neuen Termin buchen</Link>
        </Button>
        <Button asChild variant="outline">
            <Link href="/identity-card">
                <User className="mr-2 h-4 w-4" />
                Mein Ausweis
            </Link>
        </Button>
        <Button asChild variant="outline">
            <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Zur Startseite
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
