
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle, DollarSign, Tag, TrendingUp, MapPin, Clock, Scissors } from "lucide-react";
import type { ReactNode } from "react";

const priceRanges = [
    { name: "Einfacher Maschinenschnitt", price: "ab ca. 15 €" },
    { name: "Trockenhaarschnitt", price: "ab ca. 21-24 €" },
    { name: "Waschen, Schneiden, Föhnen/Stylen", price: "ca. 24-40 €" },
    { name: "Haarschnitt inklusive Bartrasur", price: "ab ca. 35-65 €" },
    { name: "Komplettpaket (Haarschnitt, Bartrasur, Styling)", price: "ca. 65 €" },
];

const influencingFactors = [
    { icon: <Tag className="w-5 h-5 text-primary" />, name: "Art des Salons", description: "Billiganbieter, Barbershops oder High-End-Salons" },
    { icon: <Scissors className="w-5 h-5 text-primary" />, name: "Art der Leistung", description: "Einfacher Schnitt vs. aufwendige Frisuren oder Farb-Services" },
    { icon: <Clock className="w-5 h-5 text-primary" />, name: "Dauer", description: "Komplexe Schnitte oder zusätzliche Leistungen wie Bartrasur oder Kopfmassage" },
    { icon: <MapPin className="w-5 h-5 text-primary" />, name: "Regionale Unterschiede", description: "Preise können je nach Stadt oder Region variieren" },
];

const InfoListItem = ({ icon, title, children }: { icon: ReactNode, title: string, children: ReactNode }) => (
    <li className="flex items-start">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-4 mt-1">
            {icon}
        </div>
        <div>
            <strong className="font-semibold text-card-foreground">{title}</strong>
            <p className="text-card-foreground/80">{children}</p>
        </div>
    </li>
);


export default function HerrenhaarschnittePage() {
    return (
        <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900/50 min-h-screen">
            <div className="container mx-auto max-w-4xl">
                <Card className="bg-card rounded-2xl shadow-md p-4 md:p-8 border-2 border-primary/20">
                    <CardHeader className="text-center">
                        <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Typische Preisspannen für Herrenhaarschnitte
                        </CardTitle>
                        <CardDescription>
                            Ein Überblick über die gängigen Preise und was sie beeinflusst.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-6">
                        <div className="space-y-6">
                             <h3 className="text-xl font-bold text-foreground border-b pb-2 flex items-center gap-2">
                                <DollarSign className="w-5 h-5" />
                                Preisspannen
                            </h3>
                            <ul className="space-y-4">
                                {priceRanges.map((item) => (
                                    <li key={item.name} className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-secondary/50 p-3 rounded-lg">
                                        <span className="text-card-foreground/90">{item.name}</span>
                                        <span className="font-bold text-primary whitespace-nowrap mt-1 sm:mt-0">{item.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <div className="space-y-6">
                             <h3 className="text-xl font-bold text-foreground border-b pb-2 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" />
                                Faktoren, die den Preis beeinflussen
                            </h3>
                            <ul className="space-y-6">
                                {influencingFactors.map((factor) => (
                                    <InfoListItem key={factor.name} icon={factor.icon} title={factor.name}>
                                        {factor.description}
                                    </InfoListItem>
                                ))}
                            </ul>
                        </div>
                    </CardContent>
                    <div className="text-center mt-8 p-4 bg-muted/50 rounded-lg">
                        <p className="text-muted-foreground">Für eine genaue Preisangabe empfiehlt es sich, direkt beim gewünschten Friseur nach der aktuellen Preisliste zu fragen oder einen Beratungstermin zu vereinbaren.</p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
