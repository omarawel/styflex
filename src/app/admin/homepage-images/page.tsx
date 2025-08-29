
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { Upload } from "lucide-react";

const homepageImages = {
  hero: {
    title: "Hero Section",
    imgSrc: "https://picsum.photos/1200/600",
    hint: "salon software"
  },
  payments: {
    title: "Payments Section",
    imgSrc: "https://picsum.photos/800/600",
    hint: "payment terminal"
  },
  vip: {
    title: "VIP Service Section",
    imgSrc: "https://picsum.photos/800/601",
    hint: "luxury beauty"
  },
  platform: [
    { title: "Platform - Salon", imgSrc: "https://picsum.photos/400/300", hint: "salon interior" },
    { title: "Platform - Barber", imgSrc: "https://picsum.photos/400/301", hint: "barber shop" },
    { title: "Platform - Customer", imgSrc: "https://picsum.photos/400/302", hint: "customer smiling" },
  ]
};

export default function AdminHomepageImagesPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Homepage-Bilder verwalten</h1>
          <p className="text-muted-foreground">Bearbeiten Sie hier die Bilder der Startseite.</p>
        </div>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>{homepageImages.hero.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <Image src={homepageImages.hero.imgSrc} alt={homepageImages.hero.title} width={600} height={300} className="rounded-lg shadow-md" />
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="hero-hint">AI Image Hint</Label>
                  <Input id="hero-hint" defaultValue={homepageImages.hero.hint} />
                </div>
                <Button variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Bild ändern
                </Button>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button>Änderungen speichern</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{homepageImages.payments.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <Image src={homepageImages.payments.imgSrc} alt={homepageImages.payments.title} width={400} height={300} className="rounded-lg shadow-md" />
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="payments-hint">AI Image Hint</Label>
                  <Input id="payments-hint" defaultValue={homepageImages.payments.hint} />
                </div>
                <Button variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Bild ändern
                </Button>
              </div>
            </div>
          </CardContent>
           <CardFooter>
            <Button>Änderungen speichern</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{homepageImages.vip.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <Image src={homepageImages.vip.imgSrc} alt={homepageImages.vip.title} width={400} height={300} className="rounded-lg shadow-md" />
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="vip-hint">AI Image Hint</Label>
                  <Input id="vip-hint" defaultValue={homepageImages.vip.hint} />
                </div>
                <Button variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Bild ändern
                </Button>
              </div>
            </div>
          </CardContent>
           <CardFooter>
            <Button>Änderungen speichern</Button>
          </CardFooter>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle>Platform Section</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homepageImages.platform.map((image) => (
                <div key={image.title} className="space-y-4">
                     <Image src={image.imgSrc} alt={image.title} width={400} height={300} className="rounded-lg shadow-md" />
                     <div className="space-y-2">
                        <Label htmlFor={`platform-hint-${image.title}`}>{image.title} - AI Hint</Label>
                        <Input id={`platform-hint-${image.title}`} defaultValue={image.hint} />
                     </div>
                      <Button variant="outline" size="sm">
                        <Upload className="mr-2 h-4 w-4" />
                        Bild ändern
                    </Button>
                </div>
            ))}
          </CardContent>
           <CardFooter>
            <Button>Alle Platform-Änderungen speichern</Button>
          </CardFooter>
        </Card>

      </div>
    </div>
  );
}
