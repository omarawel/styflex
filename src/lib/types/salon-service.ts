
import { z } from "zod";

// Zod Schema for validation
export const serviceSchema = z.object({
    name: z.string().min(3, "Name muss mindestens 3 Zeichen lang sein."),
    description: z.string().optional(),
    price: z.preprocess(
        (val) => (typeof val === 'string' ? parseFloat(val.replace(',', '.')) : val),
        z.number().min(0, "Preis muss eine positive Zahl sein.")
    ),
    duration: z.preprocess(
        (val) => (typeof val === 'string' ? parseInt(val, 10) : val),
        z.number().int().min(5, "Dauer muss mindestens 5 Minuten betragen.")
    ),
    type: z.enum(['base', 'extra']).default('extra'),
});

export type ServiceSchemaType = z.infer<typeof serviceSchema>;

export interface SalonService extends ServiceSchemaType {
    id: string;
}
