
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ImpressumPage() {
  const impressumHtml = `
    <p>Angaben gemäß § 5 TMG</p>
    <p>
      <strong>StyFlex</strong><br>
      Ein Projekt von Majesty Developers<br>
      Inhaber: Omar Jelalu Awel<br><br>
      Irenenstraße 66<br>
      40468 Düsseldorf<br><br>
      Telefon: +49 1590 6467215<br>
      E-Mail: info@majesty-developers.com<br>
      Internet: www.styflex.de
    </p>
    <p>
      <strong>Vertretungsberechtigter und inhaltlich verantwortlich:</strong><br>
      Omar Jelalu Awel (Anschrift wie oben)
    </p>
    <p>
      Umsatzsteuer-ID: Wird nachgereicht sobald vom Finanzamt zugeteilt<br>
      Gewerbeanmeldung: Landeshauptstadt Düsseldorf (2025)
    </p>
    <p>
      <strong>Haftungshinweis:</strong> Trotz sorgfältiger Kontrolle übernehmen wir keine Haftung für Inhalte externer Links.
    </p>
  `;

  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Impressum</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: impressumHtml }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
