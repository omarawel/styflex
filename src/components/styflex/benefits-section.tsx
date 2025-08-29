import { CheckIcon } from "lucide-react";

const customerBenefits = [
  "Einfache und schnelle Terminbuchung",
  "Exklusive Rabatte mit Abonnements",
  "Zugang zu den besten Salons in Düsseldorf",
  "Sichere und unkomplizierte Zahlungen",
];

const salonBenefits = [
  "Mehr Kunden durch unsere Plattform",
  "Umsatzsteigerung mit Zahlungslösungen",
  "Einfache Terminverwaltung",
  "Werbemöglichkeiten durch Premium Badge",
];

export function BenefitsSection() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Warum StyFlex wählen?
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Vorteile für Endkunden und Salons in Düsseldorf.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-card rounded-2xl shadow-md p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Für Endkunden
            </h3>
            <ul className="space-y-4">
              {customerBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start">
                  <CheckIcon className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <span className="text-card-foreground/80">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Für Salons</h3>
            <ul className="space-y-4">
              {salonBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start">
                  <CheckIcon className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <span className="text-card-foreground/80">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
