import { Button } from "@/components/ui/button";

export function NfcCardsSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Smart NFC Cards
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Check-in mühelos in Düsseldorfs Top-Salons.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card rounded-2xl shadow-md p-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Standard (PVC)</h3>
            <p className="text-lg text-muted-foreground mb-4">Langlebig für nahtlose Check-ins.</p>
            <p className="text-3xl font-bold text-primary mb-6">€14.99</p>
            <Button className="w-full text-lg">Standard bestellen</Button>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-8 text-center border-2 border-primary">
            <h3 className="text-2xl font-bold text-foreground mb-4">Premium (Bambus)</h3>
            <p className="text-lg text-muted-foreground mb-4">Umweltfreundlich und stilvoll.</p>
            <p className="text-3xl font-bold text-primary mb-6">€29.99</p>
            <Button className="w-full text-lg">Premium bestellen</Button>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Pro (Metal)</h3>
            <p className="text-lg text-muted-foreground mb-4">Luxuriös für Düsseldorfs Elite.</p>
            <p className="text-3xl font-bold text-primary mb-6">€39.99</p>
            <Button className="w-full text-lg">Pro bestellen</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
