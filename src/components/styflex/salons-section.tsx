import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

const salons = [
  {
    name: "Glam Studio Altstadt",
    badge: "Premium Badge",
    location: "Altstadt, Düsseldorf",
    services: "Haarschnitt, Färben, Maniküre",
    imgSrc: "https://picsum.photos/300/200",
    hint: "modern salon"
  },
  {
    name: "Chic Salon Oberkassel",
    badge: "Standard Badge",
    location: "Oberkassel, Düsseldorf",
    services: "Bartpflege, Augenbrauenkorrektur",
    imgSrc: "https://picsum.photos/300/201",
    hint: "classy salon"
  },
  {
    name: "Elegance Spa Flingern",
    badge: "Premium Badge",
    location: "Flingern, Düsseldorf",
    services: "Haarschnitt, Wellness-Behandlungen",
    imgSrc: "https://picsum.photos/300/202",
    hint: "spa interior"
  },
];

export function SalonsSection() {
  return (
    <section id="salons" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Düsseldorfs Premier Salons
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Buchen Sie bei erstklassigen Salons in Düsseldorf.
        </p>

        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-6 text-foreground">Ausgewählte Düsseldorfer Salons</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {salons.map((salon) => (
              <div key={salon.name} className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col">
                <Image src={salon.imgSrc} alt={salon.name} width={400} height={250} data-ai-hint={salon.hint} className="w-full h-56 object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold text-foreground mb-2">{salon.name}</h4>
                  <p className="text-sm text-primary font-semibold mb-2">{salon.badge}</p>
                  <p className="text-muted-foreground mb-1">{salon.location}</p>
                  <p className="text-muted-foreground text-sm mb-4 flex-grow">Services: {salon.services}</p>
                  <Button className="w-full mt-auto">Jetzt buchen</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 bg-secondary/50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4 text-foreground">Premium Badge Programm</h3>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Hebe deinen Salon in Düsseldorf mit unserem Badge-System hervor.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl p-6 shadow-md">
              <h4 className="text-xl font-bold mb-3 text-foreground">Standard Badge</h4>
              <p className="text-muted-foreground mb-4">Verliehen bei Anmeldung.</p>
              <ul className="text-muted-foreground text-sm space-y-2 text-left">
                <li>✓ Sichtbar in der App</li>
                <li>✓ 60% Provision auf Zusatzleistungen</li>
              </ul>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-md border-2 border-primary">
              <h4 className="text-xl font-bold mb-3 text-foreground">Premium Badge</h4>
              <p className="text-muted-foreground mb-4">Erhalte nach 3 Monaten (€49.99 Gebühr).</p>
              <ul className="text-muted-foreground text-sm space-y-2 text-left">
                <li>✓ „Empfohlen von StyFlex“</li>
                <li>✓ 70% Provision auf Zusatzleistungen</li>
                <li>✓ Zugang zu exklusiven Events</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
