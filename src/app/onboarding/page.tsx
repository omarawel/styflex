
'use client';

import { OnboardingForm } from '@/components/onboarding/onboarding-form';
import { SalonOnboardingForm } from '@/components/onboarding/salon-onboarding-form';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '@/components/ui/skeleton';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building, User } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

export default function OnboardingPage() {
  const { user, loading, refreshUser } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'customer' | 'salon' | null>(null);

  const handleRoleSelection = async (role: 'customer' | 'salon') => {
    if (user) {
        const userDocRef = doc(db, "users", user.uid);
        await updateDoc(userDocRef, { role: role });
        await refreshUser(); // Refresh user data to reflect the new role
        setSelectedRole(role);
    }
  };

  if (loading || !user) {
    return (
      <div className="container mx-auto max-w-3xl py-12">
        <div className="space-y-4">
          <Skeleton className="h-10 w-1/2" />
          <Skeleton className="h-6 w-3/4" />
          <div className="pt-8 space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  // If role is set, show the corresponding form.
  // If user.role is already set (e.g. from email signup), it will directly show the form.
  const finalRole = selectedRole || user.role;

  if (finalRole) {
     return (
        <div className="container mx-auto max-w-3xl py-12">
            {finalRole === 'salon' ? <SalonOnboardingForm /> : <OnboardingForm />}
        </div>
     );
  }

  // If no role is selected yet (for new Google Sign-Ins), show the role selection.
  return (
    <div className="container mx-auto max-w-lg py-12">
        <Card>
            <CardHeader>
                <CardTitle>Willkommen bei StyFlex!</CardTitle>
                <CardDescription>Sind Sie ein Kunde oder betreiben Sie einen Salon?</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="h-32 flex-col gap-2" onClick={() => handleRoleSelection('customer')}>
                    <User className="w-8 h-8" />
                    <span className="text-lg">Ich bin ein Kunde</span>
                </Button>
                 <Button variant="outline" className="h-32 flex-col gap-2" onClick={() => handleRoleSelection('salon')}>
                    <Building className="w-8 h-8" />
                    <span className="text-lg">Ich bin ein Salon</span>
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
