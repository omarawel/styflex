import type { Salon } from "@/lib/types/salon";
import type { ProductSchemaType } from "@/lib/types/product";

export const mockFeaturedSalons: Salon[] = [
    {
        uid: 'feat-1',
        salonName: "Luxury Cuts",
        email: 'contact@luxurycuts.de',
        role: 'salon',
        address: "Stadtzentrum",
        profilePictureUrl: "https://placehold.co/400x250",
        averageRating: 5.0,
        reviewCount: 215,
        services: [
            { name: "Exklusiver Haarschnitt", type: "base", price: 0, duration: 60, description: "Ein exklusiver Haarschnitt von unseren Top-Stylisten." },
            { name: "Farbkorrektur", type: "extra", price: 150, duration: 120, description: "Professionelle Farbkorrektur für ein perfektes Ergebnis." },
            { name: "Keratin-Behandlung", type: "extra", price: 200, duration: 180, description: "Glättet und pflegt das Haar nachhaltig." }
        ]
      },
      {
        uid: 'feat-2',
        salonName: "The Modern Barber",
        email: 'contact@modernbarber.de',
        role: 'salon',
        address: "Kreativviertel",
        profilePictureUrl: "https://placehold.co/400x250",
        averageRating: 4.9,
        reviewCount: 189,
        services: [
            { name: "Klassischer Haarschnitt", type: "base", price: 0, duration: 45, description: "Ein klassischer Herrenschnitt." },
            { name: "Premium Bartpflege", type: "base", price: 0, duration: 30, description: "Bart trimmen, formen und pflegen." },
            { name: "Gesichtsbehandlung", type: "extra", price: 45, duration: 45, description: "Entspannende Gesichtsbehandlung für Männer." }
        ]
      },
      {
        uid: 'feat-3',
        salonName: "Colorista Studio",
        email: 'contact@colorista.de',
        role: 'salon',
        address: "Altstadt",
        profilePictureUrl: "https://placehold.co/400x250",
        averageRating: 4.9,
        reviewCount: 150,
        services: [
            { name: "Haarschnitt & Styling", type: "base", price: 0, duration: 60, description: "Waschen, schneiden, föhnen und stylen." },
            { name: "Balayage", type: "extra", price: 120, duration: 150, description: "Moderne Freihand-Färbetechnik." },
            { name: "Olaplex-Behandlung", type: "extra", price: 50, duration: 30, description: "Stärkt das Haar von innen." }
        ]
      },
];

export const mockSalons: Salon[] = [
    {
        uid: '1',
        salonName: 'Schnittkunst Flingern',
        email: 'info@schnittkunst.de',
        role: 'salon',
        address: 'Ackerstraße 14, 40233 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon1/400/250',
        averageRating: 4.8,
        reviewCount: 124,
        services: [
            { name: 'Herrenschnitt', type: 'base', price: 0, duration: 30, description: "Klassischer Herrenschnitt." }, 
            { name: 'Damen-Styling', type: 'base', price: 0, duration: 45, description: "Waschen, föhnen und stylen." }, 
            { name: 'Balayage', type: 'extra', price: 120, duration: 120, description: "Moderne Freihand-Färbetechnik." }
        ],
    },
    {
        uid: '2',
        salonName: 'Barberia Pempelfort',
        email: 'contact@barberia-pempelfort.de',
        role: 'salon',
        address: 'Jülicher Str. 25, 40477 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon2/400/250',
        averageRating: 4.9,
        reviewCount: 210,
        specialties: 'Klassische Rasuren, Moderne Haarschnitte',
        services: [
            { name: 'Klassischer Haarschnitt', type: 'base', price: 0, duration: 45, description: "Der perfekte klassische Schnitt." }, 
            { name: 'Bartpflege', type: 'base', price: 0, duration: 30, description: "Trimmen und pflegen." }
        ],
    },
    {
        uid: '3',
        salonName: 'Elegance Beauty Lounge',
        email: 'termine@elegance-lounge.de',
        role: 'salon',
        address: 'Königsallee 60, 40212 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon3/400/250',
        averageRating: 5.0,
        reviewCount: 350,
        featuredSections: ['premier_salons'],
        services: [
            { name: 'Maniküre', type: 'base', price: 0, duration: 45, description: "Klassische Maniküre." }, 
            { name: 'Gesichtsbehandlung', type: 'extra', price: 80, duration: 60, description: "Tiefenreinigung und Pflege." }
        ],
    },
    {
        uid: '4',
        salonName: 'Hafen-Schnitt',
        email: 'hallo@hafenschnitt.de',
        role: 'salon',
        address: 'Speditionstraße 1, 40221 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon4/400/250',
        averageRating: 4.7,
        reviewCount: 95,
        services: [
            { name: 'Moderner Haarschnitt', type: 'base', price: 0, duration: 45, description: "Ein moderner Schnitt nach Wahl." }, 
            { name: 'Grauhaarkaschierung', type: 'extra', price: 40, duration: 30, description: "Natürliche Abdeckung grauer Haare." }
        ],
    },
    {
        uid: '5',
        salonName: 'Lockenwerkstatt Bilk',
        email: 'info@lockenwerkstatt.de',
        role: 'salon',
        address: 'Bilker Allee 50, 40219 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon5/400/250',
        averageRating: 4.8,
        reviewCount: 150,
        specialties: 'Lockenschnitte, Naturkrause',
        services: [
            { name: 'Lockenschnitt', type: 'base', price: 0, duration: 60, description: "Spezieller Schnitt für Locken." }, 
            { name: 'Tiefenpflege', type: 'extra', price: 35, duration: 30, description: "Intensive Pflege für Locken." }
        ],
    },
    {
        uid: '6',
        salonName: 'Kaiserswerth Coiffeur',
        email: 'service@k-coiffeur.de',
        role: 'salon',
        address: 'Kaiserswerther Markt 10, 40489 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon6/400/250',
        averageRating: 4.9,
        reviewCount: 180,
        services: [
            { name: 'Damen Haarschnitt', type: 'base', price: 0, duration: 60, description: "Waschen, Schneiden, Föhnen." }, 
            { name: 'Strähnchen', type: 'extra', price: 90, duration: 120, description: "Klassische Foliensträhnen." }
        ],
    },
     {
        uid: '7',
        salonName: 'Oberkassel Barber',
        email: 'team@oberkassel-barber.de',
        role: 'salon',
        address: 'Luegallee 7, 40545 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon7/400/250',
        averageRating: 4.9,
        reviewCount: 250,
        specialties: 'Bartrasur, Herrenschnitte',
        services: [
            { name: 'Herren Haarschnitt', type: 'base', price: 0, duration: 45, description: "Klassisch oder modern." }, 
            { name: 'Nassrasur', type: 'base', price: 0, duration: 30, description: "Traditionelle Nassrasur." }
        ],
    },
    {
        uid: '8',
        salonName: 'Derendorf Color Studio',
        email: 'color@derendorf-studio.de',
        role: 'salon',
        address: 'Tussmannstraße 70, 40477 Düsseldorf',
        profilePictureUrl: 'https://picsum.photos/seed/salon8/400/250',
        averageRating: 4.8,
        reviewCount: 110,
        specialties: 'Haarfarben, Balayage',
        services: [
            { name: 'Ansatzfärbung', type: 'base', price: 0, duration: 90, description: "Färben des nachgewachsenen Ansatzes." }, 
            { name: 'Balayage', type: 'extra', price: 150, duration: 180, description: "Moderne Freihand-Färbetechnik." }
        ],
    },
    ...mockFeaturedSalons
];

export const mockProducts: ProductSchemaType[] = [
    {
        name: "Wella Organic Shampoo",
        brand: "Wella",
        price: 24.99,
        stock: 50,
        rating: 4.8,
        description: "Nachhaltiges Shampoo für gesundes und glänzendes Haar. Frei von Sulfaten und Parabenen.",
        imgSrc: "https://placehold.co/400x500/EFE8D5/8A6F4A?text=Wella",
    },
    {
        name: "Schwarzkopf Styling Gel",
        brand: "Schwarzkopf",
        price: 19.99,
        stock: 100,
        rating: 4.5,
        description: "Extra starker Halt für kreative und langanhaltende Styles, ohne zu verkleben.",
        imgSrc: "https://placehold.co/400x500/333333/FFFFFF?text=SKP",
    },
    {
        name: "Nivea Facial Cleanser",
        brand: "Nivea",
        price: 29.99,
        salePrice: 24.99,
        stock: 75,
        rating: 4.7,
        description: "Sanfte Reinigung für eine sichtbar klarere und strahlende Haut. Für alle Hauttypen geeignet.",
        imgSrc: "https://placehold.co/400x500/003366/FFFFFF?text=Nivea",
    },
     {
        name: "L'Oréal Elnett Haarspray",
        brand: "L'Oréal",
        price: 15.99,
        stock: 120,
        rating: 4.9,
        description: "Legendärer Halt und natürlicher Glanz. Lässt sich leicht ausbürsten.",
        imgSrc: "https://placehold.co/400x500/D4AF37/000000?text=Elnett",
    },
];
