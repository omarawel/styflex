
'use client';

import { WelcomeHeader } from '@/components/dashboard/welcome-header';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { UpcomingAppointment } from '@/components/dashboard/upcoming-appointment';
import { Recommendations } from '@/components/dashboard/recommendations';
import { useAuth } from '@/context/auth-context';
import { OnboardingForm } from '@/components/onboarding/onboarding-form';
import { SalonOnboardingForm } from '@/components/onboarding/salon-onboarding-form';
import { Skeleton } from '@/components/ui/skeleton';
import { SalonDashboard } from '@/components/dashboard/salon/salon-dashboard';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user?.role === 'admin') {
      router.push('/admin/dashboard');
    }
  }, [user, loading, router]);


  if (loading || !user || user.role === 'admin') {
    return (
       <div className="flex flex-col gap-8 p-4 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <Skeleton className="h-10 w-64 mb-2" />
                <Skeleton className="h-6 w-96" />
            </div>
            <div className="flex items-center gap-2">
                <Skeleton className="h-10 w-48" />
                <Skeleton className="h-10 w-40" />
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Skeleton className="h-64 w-full" />
            </div>
             <div>
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
      </div>
    );
  }
  
  if (!user.onboardingCompleted) {
     return (
        <div className="container mx-auto max-w-3xl py-12">
            {user.role === 'salon' ? <SalonOnboardingForm /> : <OnboardingForm />}
        </div>
     )
  }

  if (user.role === 'salon') {
    return <SalonDashboard />;
  }

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <WelcomeHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatsCards />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <UpcomingAppointment />
          <RecentActivity />
        </div>
        <div className="flex flex-col gap-8">
          <Recommendations />
        </div>
      </div>
    </div>
  );
}
