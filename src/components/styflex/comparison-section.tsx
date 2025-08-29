export function ComparisonSection() {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          StyFlex Abonnement vs. Herkömmlicher Friseur
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Wie schneidet StyFlex im Vergleich zu einem herkömmlichen Friseurbesuch ohne Abo ab? (Basisleistungen: 30–40 € pro Besuch)
        </p>
        <div className="overflow-x-auto bg-card rounded-lg shadow-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-accent">
                <th className="p-4 text-accent-foreground font-bold">Merkmale</th>
                <th className="p-4 text-accent-foreground font-bold">StyFlex Basic (Jährlich)</th>
                <th className="p-4 text-accent-foreground font-bold">StyFlex Premium (Jährlich)</th>
                <th className="p-4 text-accent-foreground font-bold">StyFlex Pro (Jährlich)</th>
                <th className="p-4 text-accent-foreground font-bold">Herkömmliche Friseurbesuche</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Kosten pro Jahr</td>
                <td className="p-4 text-muted-foreground">215,89 € (~17,99 €/Monat)</td>
                <td className="p-4 text-muted-foreground">431,89 € (~35,99 €/Monat)</td>
                <td className="p-4 text-muted-foreground">647,89 € (~53,99 €/Monat)</td>
                <td className="p-4 text-muted-foreground">360–480 €</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Anzahl der Basisleistungen</td>
                <td className="p-4 text-muted-foreground">12 (1 pro Monat)</td>
                <td className="p-4 text-muted-foreground">24 (2 pro Monat)</td>
                <td className="p-4 text-muted-foreground">36 (3 pro Monat)</td>
                <td className="p-4 text-muted-foreground">12 (bei 1 Besuch pro Monat)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Kosten pro Basisleistung</td>
                <td className="p-4 text-muted-foreground">~17,99 €</td>
                <td className="p-4 text-muted-foreground">~17,99 €</td>
                <td className="p-4 text-muted-foreground">~17,99 €</td>
                <td className="p-4 text-muted-foreground">30–40 €</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Rabatt auf Zusatzleistungen</td>
                <td className="p-4 text-muted-foreground">5%</td>
                <td className="p-4 text-muted-foreground">10%</td>
                <td className="p-4 text-muted-foreground">20%</td>
                <td className="p-4 text-muted-foreground">Keine</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">Treueprogramm</td>
                <td className="p-4 text-muted-foreground">Ja</td>
                <td className="p-4 text-muted-foreground">Ja</td>
                <td className="p-4 text-muted-foreground">Ja</td>
                <td className="p-4 text-muted-foreground">Selten</td>
              </tr>
              <tr>
                <td className="p-4 text-card-foreground/90 font-medium">Zusätzliche Vorteile</td>
                <td className="p-4 text-muted-foreground">Green-Option, einfache Buchung</td>
                <td className="p-4 text-muted-foreground">Bessere Zeiten, mehr Leistungen</td>
                <td className="p-4 text-muted-foreground">Priorität, höchste Rabatte</td>
                <td className="p-4 text-muted-foreground">Keine</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
