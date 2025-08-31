
import { z } from "zod";

export const productSchema = z.object({
    name: z.string().min(3, "Name muss mindestens 3 Zeichen lang sein."),
    brand: z.string().min(2, "Marke muss mindestens 2 Zeichen lang sein."),
    price: z.preprocess(
        (val) => (typeof val === 'string' ? parseFloat(val.replace(',', '.')) : val),
        z.number().positive("Preis muss eine positive Zahl sein.")
    ),
    salePrice: z.preprocess(
        (val) => (val === '' || val === null || val === undefined ? undefined : (typeof val === 'string' ? parseFloat(val.replace(',', '.')) : val)),
        z.number().positive("Sonderpreis muss eine positive Zahl sein.").optional()
    ),
    stock: z.preprocess(
        (val) => (typeof val === 'string' ? parseInt(val, 10) : val),
        z.number().int().min(0, "Lagerbestand kann nicht negativ sein.")
    ),
    rating: z.preprocess(
        (val) => (typeof val === 'string' ? parseFloat(val.replace(',', '.')) : val),
        z.number().min(0).max(5, "Bewertung muss zwischen 0 und 5 liegen.")
    ),
    description: z.string().optional(),
    imgSrc: z.string().optional(),
});

export type ProductSchemaType = z.infer<typeof productSchema>;

export interface Product extends ProductSchemaType {
    id: string;
    createdAt?: string; 
}
