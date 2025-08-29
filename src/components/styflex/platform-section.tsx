import Image from "next/image";

const platforms = [
  {
    title: "Salon",
    description: "Für Friseursalons in Düsseldorf, die mehr Kunden erreichen möchten.",
    imgSrc: "https://picsum.photos/400/300",
    hint: "salon interior"
  },
  {
    title: "Barber",
    description: "Für Barbershops, die moderne Buchungslösungen suchen.",
    imgSrc: "https://picsum.photos/400/301",
    hint: "barber shop"
  },
  {
    title: "Kunden",
    description: "Für Kunden, die einfach und schnell Termine buchen möchten.",
    imgSrc: "https://picsum.photos/400/302",
    hint: "customer smiling"
  }
]

export function PlatformSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-foreground">
          Eine Plattform für alle
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {platforms.map(platform => (
            <div key={platform.title} className="bg-card rounded-2xl shadow-md overflow-hidden">
              <Image 
                src={platform.imgSrc}
                alt={platform.title}
                width={400}
                height={300}
                data-ai-hint={platform.hint}
                className="w-full h-56 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{platform.title}</h3>
                <p className="text-muted-foreground">{platform.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
