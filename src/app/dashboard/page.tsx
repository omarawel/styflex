
import { WelcomeHeader } from '@/components/dashboard/welcome-header';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { UpcomingAppointment } from '@/components/dashboard/upcoming-appointment';
import { Recommendations } from '@/components/dashboard/recommendations';
import { MembershipStatus } from '@/components/dashboard/membership-status';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <WelcomeHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCards />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <UpcomingAppointment />
          <RecentActivity />
        </div>
        <div className="flex flex-col gap-8">
          <QuickActions />
          <MembershipStatus />
        </div>
      </div>
      <Recommendations />
    </div>
  );
}
