
'use client';

import { OnboardingForm } from '@/components/onboarding/onboarding-form';
import { SalonOnboardingForm } from '@/components/onboarding/salon-onboarding-form';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '@/components/ui/skeleton';

export default function OnboardingPage() {
  const { user, loading } = useAuth();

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

  return (
    <div className="container mx-auto max-w-3xl py-12">
      {user.role === 'salon' ? <SalonOnboardingForm /> : <OnboardingForm />}
    </div>
  );
}
