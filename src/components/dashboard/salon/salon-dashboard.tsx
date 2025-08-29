
import { SalonWelcomeHeader } from './salon-welcome-header';
import { SalonStatsCards } from './salon-stats-cards';
import { SalonQuickActions } from './salon-quick-actions';

export function SalonDashboard() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
        <SalonWelcomeHeader />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SalonStatsCards />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                {/* placeholder for upcoming appointments list */}
                 <div className="border-2 border-dashed rounded-lg h-96 flex items-center justify-center">
                    <p className="text-muted-foreground">Upcoming Appointments will be shown here.</p>
                 </div>
            </div>
            <div>
                <SalonQuickActions />
            </div>
        </div>
    </div>
  );
}
