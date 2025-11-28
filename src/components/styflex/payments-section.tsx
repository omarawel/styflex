'use client';

import Image from "next/image";
import { CheckIcon } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";

export function PaymentsSection() {
  const { t } = useLanguage();
  const paymentFeatures = t('paymentFeaturesList');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImage() {
        const imagesData = await getHomepageImages();
        if (imagesData?.payments?.images?.[0]?.imgSrc) {
            setImageUrl(imagesData.payments.images[0].imgSrc);
        } else {
            setImageUrl("https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxQYXltZW50JTIwfGVufDB8fHx8MTc2NDMzMzM5OHww&ixlib=rb-4.1.0&q=80&w=1080");
        }
        setLoading(false);
    }
    fetchImage();
  }, []);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('paymentsTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('paymentsSubtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            {loading ? <Skeleton className="rounded-2xl w-full aspect-[4/3]" /> : (
                <Image 
                    src={imageUrl || "https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxQYXltZW50JTIwfGVufDB8fHx8MTc2NDMzMzM5OHww&ixlib=rb-4.1.0&q=80&w=1080"}
                    alt={t('paymentAlt')}
                    width={800}
                    height={600}
                    data-ai-hint="payment terminal"
                    className="rounded-2xl shadow-md w-full" 
                />
            )}
          </div>
          <div>
            <ul className="space-y-4">
                {paymentFeatures.map((feature: string) => (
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
