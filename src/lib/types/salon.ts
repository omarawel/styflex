
import type { SalonService } from "./salon-service";

// Create a new type definition file for Salon
export interface Salon {
    uid: string;
    email: string;
    role: 'salon';
    salonName: string;
    address?: string;
    profilePictureUrl?: string;
    galleryImageUrls?: string[];
    services?: SalonService[];
    createdAt?: string;
    featuredSections?: string[];
    // Add any other relevant salon properties
    approved?: boolean;
    description?: string;
    phone?: string;
    website?: string;
    specialties?: string;
    averageRating?: number;
    reviewCount?: number;
}
