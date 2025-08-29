import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CheckIcon } from "lucide-react";

const vipFeatures = [
    "On-Demand Haar- und Kosmetikdienstleistungen",
    "Express-Styling für Events",
    "Private Wellness-Behandlungen",
]

export function VipServiceSection() {
  return (
    <section id="vip" className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              VIP Service in Düsseldorf
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Exklusive mobile Beauty-Dienstleistungen mit einer 40% Provisionsstruktur – ohne Zahlungsgebühren.
            </p>
            <ul className="mb-8 space-y-4">
              {vipFeatures.map(feature => (
                <li key={feature} className="flex items-start text-lg">
                    <CheckIcon className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" className="text-lg">VIP Service buchen</Button>
          </div>
          <div className="order-1 md:order-2">
            <Image 
                src="https://picsum.photos/800/601"
                alt="VIP Service"
                width={800}
                height={600}
                data-ai-hint="luxury beauty"
                className="rounded-2xl shadow-md w-full" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
