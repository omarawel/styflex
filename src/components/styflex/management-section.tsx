export function ManagementSection() {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Unternehmensführung
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          StyFlex unterstützt dich dabei, deinen Salon in Düsseldorf weiterzuentwickeln, neue Kunden zu gewinnen und den Umsatz zu steigern. Sieh dir an, wie es funktioniert.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-bold text-foreground mb-2">Buchungen</h3>
            <p className="text-muted-foreground">Verwalte Termine einfach und effizient.</p>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-bold text-foreground mb-2">Kunden</h3>
            <p className="text-muted-foreground">Behalte den Überblick über deine Kundenbasis.</p>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-bold text-foreground mb-2">Umsatz</h3>
            <p className="text-muted-foreground">Steigere deinen Umsatz mit unseren Tools.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
