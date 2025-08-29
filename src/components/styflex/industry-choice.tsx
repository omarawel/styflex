import Image from "next/image";

export function IndustryChoice() {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Die bevorzugte Wahl der Branche
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Wir sind die führende Plattform für Friseursalons in Düsseldorf. Unsere Bemühungen, die beste Buchungssoftware aufzubauen und Kunden ein einzigartiges Erlebnis zu bieten, finden in der Branche höchste Anerkennung.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card rounded-2xl p-6 shadow-md">
            <p className="text-5xl font-bold text-primary mb-4">26%</p>
            <h3 className="text-xl font-bold text-foreground mb-2">Mehr Kunden</h3>
            <p className="text-muted-foreground">
              Gewinne neue Kunden und verwandle sie in Stammgäste – auf der führenden Plattform für die Beauty-Branche in Düsseldorf. Tag für Tag.
            </p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-md flex flex-col">
            <div className="relative w-full h-48 mb-4">
                <Image 
                    src="https://picsum.photos/400/200"
                    alt="Salon Testimonial"
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint="happy customer"
                    className="rounded-lg"
                />
            </div>
            <blockquote className="text-muted-foreground italic flex-grow">
              "StyFlex hat unseren Salon in Düsseldorf revolutioniert. Wir haben mehr Kunden als je zuvor!"
            </blockquote>
            <p className="text-foreground font-medium mt-2">– Glam Studio Altstadt</p>
          </div>
        </div>
      </div>
    </section>
  );
}
