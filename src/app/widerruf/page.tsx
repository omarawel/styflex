
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function WiderrufPage() {
  const widerrufHtml = `
    <p>Sie haben das Recht, binnen 14 Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.</p>
    <p>Die Widerrufsfrist beträgt 14 Tage ab Vertragsschluss.</p>
    <p>Um Ihr Widerrufsrecht auszuüben, senden Sie eine klare Erklärung an:<br>
    Majesty Developers – StyFlex<br>
    Omar Jelalu Awel, Irenenstraße 66, 40468 Düsseldorf<br>
    E-Mail: info@majesty-developers.com
    </p>
    <p><strong>Wichtig:</strong> Das Widerrufsrecht erlischt vorzeitig, wenn Sie der sofortigen Leistungserbringung zustimmen und wir die Leistung vollständig erbracht haben.</p>
  `;

  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Widerrufsbelehrung</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: widerrufHtml }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
