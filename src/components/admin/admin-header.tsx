
'use client';

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Home } from "lucide-react";

export function AdminHeader() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Übersicht und Verwaltung der StyFlex-Plattform.</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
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
