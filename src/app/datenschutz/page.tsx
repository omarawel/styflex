
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DatenschutzPage() {
  const datenschutzHtml = `
    <p>Stand: November 2025</p>

    <strong>1. Verantwortlicher</strong><br>
    Omar Jelalu Awel<br>
    Majesty Developers (StyFlex)<br>
    Irenenstraße 66, 40468 Düsseldorf<br>
    E-Mail: info@majesty-developers.com

    <br><br><strong>2. Datenverarbeitung bei Nutzung von StyFlex</strong>
    - Beim reinen Besuch: IP-Adresse (anonymisiert), Browser, Zeitstempel → Server-Logs (7 Tage)<br>
    - Bei Registrierung/Nutzung: E-Mail, Name, ggf. Zahlungsdaten → Vertragserfüllung (Art. 6 Abs. 1 b DSGVO)<br>
    - Cookies: Nur technisch notwendige (Session). Kein Tracking ohne Einwilligung.

    <br><br><strong>3. Weitergabe</strong>
    <p>Nur an technische Dienstleister mit Auftragsverarbeitungsvertrag (z. B. Hetzner, Stripe, Mailgun).</p>

    <br><strong>4. Deine Rechte</strong>
    <p>Auskunft, Löschung, Widerruf, Beschwerde bei der Landesbeauftragten für Datenschutz NRW.</p>

    <p>Kontakt für alle Anfragen: info@majesty-developers.com</p>
  `;

  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Datenschutzerklärung</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: datenschutzHtml }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
