// Create a new type definition file for Salon
export interface Salon {
    uid: string;
    email: string;
    role: 'salon';
    salonName: string;
    address?: string;
    profilePictureUrl?: string;
    galleryImageUrls?: string[];
    services?: { name: string; type: 'base' | 'extra'; price: number; }[];
    createdAt?: string;
    featuredSections?: string[];
    // Add any other relevant salon properties
}
