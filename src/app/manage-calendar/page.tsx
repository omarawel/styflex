
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";

export default function ManageCalendarPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Kalender verwalten</CardTitle>
          <CardDescription>Verwalten Sie Ihre Verfügbarkeit und sehen Sie Ihre anstehenden Termine.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                     <Calendar
                        mode="multiple"
                        className="rounded-md border"
                    />
                </div>
                <div className="w-full md:w-1/3">
                    <h3 className="font-bold text-lg mb-4">Termine für heute</h3>
                     <div className="border-2 border-dashed rounded-lg h-64 flex items-center justify-center">
                        <p className="text-muted-foreground text-center">Keine Termine für das ausgewählte Datum.</p>
                     </div>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
