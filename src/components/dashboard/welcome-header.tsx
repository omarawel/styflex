
'use client';

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Home } from "lucide-react";

export function WelcomeHeader() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  // Extract a username from the email, fallback to 'Alex' if no user
  const username = user?.email ? user.email.split('@')[0] : 'Alex';
  const capitalizedUsername = username.charAt(0).toUpperCase() + username.slice(1);

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome back, {capitalizedUsername}!</h1>
        <p className="text-muted-foreground">Here's what's happening with your beauty schedule today.</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <Button>Book New Appointment</Button>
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
