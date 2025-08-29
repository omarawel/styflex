
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Star } from "lucide-react";

const recommendations = [
    {
        name: "Wellness-Massage",
        salon: "Elegance Spa Flingern",
        imgSrc: "https://picsum.photos/200/200?random=11",
        hint: "spa massage",
    },
    {
        name: "Luxe Maniküre",
        salon: "Chic Salon Oberkassel",
        imgSrc: "https://picsum.photos/200/200?random=12",
        hint: "manicure nails",
    },
    {
        name: "Barber's Special Shave",
        salon: "The Dapper Gent",
        imgSrc: "https://picsum.photos/200/200?random=13",
        hint: "barber shave",
    }
];

export function Recommendations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Empfehlungen für Sie</CardTitle>
        <CardDescription>Basierend auf Ihren letzten Buchungen könnten Ihnen diese Services gefallen.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((rec) => (
             <div key={rec.name} className="bg-secondary/50 rounded-lg p-4 flex items-center gap-4">
                <Image 
                    src={rec.imgSrc} 
                    alt={rec.name}
                    width={80}
                    height={80}
                    data-ai-hint={rec.hint}
                    className="rounded-md"
                />
                <div className="flex-1">
                    <p className="font-semibold">{rec.name}</p>
                    <p className="text-sm text-muted-foreground">{rec.salon}</p>
                    <Button size="sm" variant="outline" className="mt-2">Entdecken</Button>
                </div>
             </div>
        ))}
      </CardContent>
    </Card>
  );
}
