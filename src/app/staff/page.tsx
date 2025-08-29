
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlusCircle, Calendar, Edit } from "lucide-react";

const staffMembers = [
  {
    name: "Julia Schneider",
    specialty: "Color Expert & Balayage",
    avatar: "https://picsum.photos/100/100?random=10",
  },
  {
    name: "Max Fischer",
    specialty: "Men's Cuts & Barbering",
    avatar: "https://picsum.photos/100/100?random=11",
  },
  {
    name: "Sophie Wagner",
    specialty: "Bridal & Updo Stylist",
    avatar: "https://picsum.photos/100/100?random=12",
  },
   {
    name: "Laura Becker",
    specialty: "Extensions & Styling",
    avatar: "https://picsum.photos/100/100?random=13",
  },
];

export default function StaffPage() {
  return (
    <div className="p-4 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
                <h1 className="text-3xl font-bold">Mitarbeiter verwalten</h1>
                <p className="text-muted-foreground">Fügen Sie Ihr Team hinzu und verwalten Sie deren Profile und Zeitpläne.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Neuen Mitarbeiter hinzufügen
            </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {staffMembers.map((member) => (
          <Card key={member.name}>
            <CardContent className="p-6 flex flex-col items-center text-center">
              <Avatar className="w-24 h-24 mb-4 border-4 border-primary/20">
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl">{member.name}</CardTitle>
              <CardDescription className="text-primary mt-1">{member.specialty}</CardDescription>
              <div className="flex gap-2 mt-4">
                 <Button variant="outline" size="sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Kalender
                </Button>
                <Button variant="secondary" size="sm">
                    <Edit className="mr-2 h-4 w-4" />
                    Bearbeiten
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
