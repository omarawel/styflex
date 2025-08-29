'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
    {
        question: "Was macht StyFlex zur führenden Plattform für Friseursalons?",
        answer: "StyFlex bietet eine einfache Buchungsplattform, exklusive Vorteile für Salons in Düsseldorf und ein nahtloses Erlebnis für Kunden."
    },
    {
        question: "Wie hilft StyFlex meinem Salon zu wachsen?",
        answer: "Wir bringen neue Kunden, bieten Werbemöglichkeiten und helfen dir, deinen Umsatz mit unserem Premium Badge Programm zu steigern."
    },
    {
        question: "Gibt es versteckte Kosten?",
        answer: "Nein, StyFlex ist transparent. Alle Gebühren werden klar kommuniziert, und es gibt keine versteckten Kosten."
    },
    {
        question: "Gibt es eine Mindestlaufzeit?",
        answer: "Nein, unsere Pläne sind flexibel und können monatlich gekündigt werden."
    },
    {
        question: "Ist StyFlex für Salons jeder Größe geeignet?",
        answer: "Ja, StyFlex unterstützt kleine und große Salons in Düsseldorf gleichermaßen."
    },
];

export function FaqSection() {
    return (
        <section className="py-16 bg-secondary/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
                    Häufig gestellte Fragen
                </h2>
                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
