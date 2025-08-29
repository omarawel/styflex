
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export default function BookingsPage() {
  const { user, loading } = useAuth();

  if (loading) {
     return (
        <div className="p-4 md:p-8">
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-64 mt-2" />
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center text-center h-64 border-2 border-dashed rounded-lg">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <Skeleton className="h-6 w-40 mt-4" />
                        <Skeleton className="h-4 w-56 mt-2" />
                    </div>
                </CardContent>
            </Card>
        </div>
     )
  }

  return (
    <div className="p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Termine</h1>
            <Card>
                <CardContent className="p-8">
                {user ? (
                    <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
                        <Calendar className="w-16 h-16 mb-6 text-primary" />
                        <h2 className="text-2xl font-semibold text-foreground mb-2">Keine Termine</h2>
                        <p className="mb-6">Wenn Sie eine Dienstleistung buchen, wird sie hier angezeigt.</p>
                        <Button asChild>
                            <Link href="/#salons">Salons suchen</Link>
                        </Button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
                        <Calendar className="w-16 h-16 mb-6" />
                        <h2 className="text-2xl font-semibold text-foreground mb-2">Keine Termine</h2>
                        <p className="max-w-sm mb-6">Melde dich an oder registriere dich, um bevorstehende und vergangene Termine zu verwalten</p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
                             <Button asChild className="w-full">
                                <Link href="/#salons">Salons suchen</Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full">
                                <Link href="/auth">Anmelden oder registrieren</Link>
                            </Button>
                        </div>
                    </div>
                )}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
