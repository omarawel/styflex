
'use client';

import { Button } from "@/components/ui/button";

export function WelcomeHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome back, Alex!</h1>
        <p className="text-muted-foreground">Here's what's happening with your beauty schedule today.</p>
      </div>
      <Button>Book New Appointment</Button>
    </div>
  );
}
