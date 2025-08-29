import { Button } from "@/components/ui/button";
import Image from "next/image";

const products = [
  {
    name: "Wella Organic Shampoo",
    brand: "Von Wella Professionals",
    price: "€24.99",
    description: "Nachhaltiges Shampoo.",
    imgSrc: "https://picsum.photos/400/310",
    hint: "shampoo bottle"
  },
  {
    name: "Schwarzkopf Styling Gel",
    brand: "Von Schwarzkopf",
    price: "€19.99",
    description: "Langanhaltender Halt.",
    imgSrc: "https://picsum.photos/400/311",
    hint: "hair gel"
  },
  {
    name: "Nivea Facial Cleanser",
    brand: "Von Nivea",
    price: "€29.99",
    description: "Sanfte Reinigung.",
    imgSrc: "https://picsum.photos/400/312",
    hint: "face cleanser"
  },
]

export function ShopSection() {
  return (
    <section id="shop" className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Shop Düsseldorfs Beauty Essentials
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Premium-Produkte von deutschen Marken. Kaufe 3, erhalte das günstigste gratis!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.name} className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col">
              <Image 
                src={product.imgSrc}
                alt={product.name}
                width={400}
                height={300}
                data-ai-hint={product.hint}
                className="w-full h-56 object-cover" 
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
                <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
                <p className="text-muted-foreground mb-6 flex-grow">{product.description}</p>
                <Button className="w-full text-lg mt-auto">In den Warenkorb</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
