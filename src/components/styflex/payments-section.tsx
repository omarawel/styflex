import Image from "next/image";
import { CheckIcon } from "lucide-react";

const paymentFeatures = [
    "Akzeptiere Zahlungen schnell und sicher",
    "Integrierte Lösung für deinen Salon",
    "Keine zusätzlichen Gebühren",
]

export function PaymentsSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Steigere deinen Umsatz mit Zahlungen
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Nutze die Vorteile von sicheren und einfachen Zahlungen direkt über StyFlex.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <Image 
                src="https://picsum.photos/800/600"
                alt="Salon Payment"
                width={800}
                height={600}
                data-ai-hint="payment terminal"
                className="rounded-2xl shadow-md w-full" 
            />
          </div>
          <div>
            <ul className="space-y-4">
                {paymentFeatures.map(feature => (
                    <li key={feature} className="flex items-start text-lg">
                        <CheckIcon className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                    </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
