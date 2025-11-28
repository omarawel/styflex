
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { addSalonService } from "@/lib/firebase/salon-service";
import { serviceSchema, type ServiceSchemaType } from "@/lib/types/salon-service";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddServicePage() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ServiceSchemaType>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      duration: 30,
    }
  });

  const onSubmit = async (data: ServiceSchemaType) => {
    if (!user) {
      toast({ title: "Fehler", description: "Sie müssen angemeldet sein, um eine Dienstleistung hinzuzufügen.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      await addSalonService(user.uid, data);
      toast({ title: "Erfolg!", description: "Die neue Dienstleistung wurde erfolgreich hinzugefügt." });
      router.push('/settings'); // Redirect to settings to see the service list
    } catch (error) {
      toast({ title: "Fehler", description: "Die Dienstleistung konnte nicht hinzugefügt werden.", variant: "destructive" });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Neue Dienstleistung hinzufügen</CardTitle>
          <CardDescription>Fügen Sie die Details Ihrer neuen Dienstleistung hinzu, um sie für Kunden buchbar zu machen.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name der Dienstleistung</FormLabel>
                    <FormControl>
                      <Input placeholder="z.B. Klassischer Haarschnitt" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Beschreibung</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Beschreiben Sie, was diese Dienstleistung beinhaltet." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preis (€)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" placeholder="z.B. 45" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dauer (Minuten)</FormLabel>
                      <FormControl>
                        <Input type="number" step="5" placeholder="z.B. 30" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Wird gespeichert..." : "Dienstleistung speichern"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
