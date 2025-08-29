import { Button } from "@/components/ui/button";

export function SubscriptionsSection() {
  return (
    <section id="abos" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Vergleiche unsere Jahres-Abonnements
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Wähle das perfekte Abonnement für deine Bedürfnisse in Düsseldorf.
        </p>
        <div className="overflow-x-auto bg-card rounded-lg shadow-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-accent">
                <th className="p-4 text-accent-foreground font-bold">Merkmale</th>
                <th className="p-4 text-accent-foreground font-bold text-center">Basic</th>
                <th className="p-4 text-accent-foreground font-bold text-center">Premium</th>
                <th className="p-4 text-accent-foreground font-bold text-center">Pro</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Preis (monatlich)</td>
                <td className="p-4 text-muted-foreground text-center">19,99 €</td>
                <td className="p-4 text-muted-foreground text-center">39,99 €</td>
                <td className="p-4 text-muted-foreground text-center">59,99 €</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Preis (jährlich, 10 % Rabatt)</td>
                <td className="p-4 text-muted-foreground text-center">215,89 €</td>
                <td className="p-4 text-muted-foreground text-center">431,89 €</td>
                <td className="p-4 text-muted-foreground text-center">647,89 €</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Anzahl der Basisleistungen/Monat</td>
                <td className="p-4 text-muted-foreground text-center">1</td>
                <td className="p-4 text-muted-foreground text-center">2</td>
                <td className="p-4 text-muted-foreground text-center">3</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Rabatt auf Zusatzleistungen</td>
                <td className="p-4 text-muted-foreground text-center">5%</td>
                <td className="p-4 text-muted-foreground text-center">10%</td>
                <td className="p-4 text-muted-foreground text-center">20%</td>
              </tr>
              <tr>
                <td className="p-4"></td>
                <td className="p-4"><Button className="w-full">Basic wählen</Button></td>
                <td className="p-4"><Button className="w-full">Premium wählen</Button></td>
                <td className="p-4"><Button className="w-full">Pro wählen</Button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
