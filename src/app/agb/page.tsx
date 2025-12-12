
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AgbPage() {
  const agbHtml = `
    <p>Stand: November 2025</p>

    <br><strong>§ 1 Geltungsbereich</strong>
    <p>Diese AGB gelten für die Nutzung von StyFlex (im Folgenden „Dienst“), betrieben von Majesty Developers, Inhaber Omar Jelalu Awel, Irenenstraße 66, 40468 Düsseldorf.</p>

    <br><strong>§ 2 Vertragsschluss</strong>
    <p>Durch Abschluss der Registrierung / Kauf eines Abos kommt ein Vertrag zustande.</p>

    <br><strong>§ 3 Leistungsumfang</strong>
    - Kostenlose Version: eingeschränkte Funktionen<br>
    - Premium-Version: monatlich 9,99 € / jährlich 99 € (inkl. 19 % MwSt.)<br>
    - Laufzeit: monatlich kündbar, bei Jahresabo bis 14 Tage vor Verlängerung

    <br><br><strong>§ 4 Zahlung</strong>
    <p>Zahlung über Stripe. Rechnungen per E-Mail. Zahlungsziel: sofort.</p>

    <br><strong>§ 5 Nutzungsrecht</strong>
    <p>Einfaches, nicht übertragbares Nutzungsrecht für die Laufzeit. Keine Weitervermietung.</p>

    <br><strong>§ 6 Verfügbarkeit</strong>
    <p>Mindestens 99 % im Jahresmittel. Keine Haftung bei höherer Gewalt oder Wartungsarbeiten (angekündigt).</p>

    <br><strong>§ 7 Kündigung & Widerruf</strong>
    - Verbraucher: 14 Tage Widerrufsrecht (entfällt bei Beginn der Leistung mit Zustimmung)<br>
    - Kündigung Premium: jederzeit mit Wirkung zum nächsten Abrechnungszeitpunkt

    <br><br><strong>§ 8 Haftung</strong>
    <p>Haftung nur bei Vorsatz und grober Fahrlässigkeit. Keine Haftung für entgangenen Gewinn oder Datenverlust.</p>

    <br><strong>§ 9 Schlussbestimmungen</strong>
    <p>Gerichtsstand Düsseldorf (soweit zulässig). Es gilt deutsches Recht.</p>
  `;

  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Allgemeine Geschäftsbedingungen (AGB)</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: agbHtml }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
