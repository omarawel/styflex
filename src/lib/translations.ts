
export const translations = {
  de: {
    // Header
    navLinks: [
      { href: '/about-us', label: 'Über Uns', auth: false },
      { href: '#abos', label: 'Abos', auth: false },
      { href: '#vip', label: 'VIP', auth: false },
      { href: '/vip-stylists', label: 'VIP Stylisten', auth: false },
      { href: '#salons', label: 'Salons', auth: false },
      { href: '#shop', label: 'Shop', auth: false },
      { href: '/dashboard', label: 'Dashboard', auth: true },
      { href: '/bookings', label: 'Termine', auth: true },
    ],
    forBusinesses: 'Für Unternehmen',
    signInOrRegister: 'Anmelden oder registrieren',
    home: 'Startseite',
    payments: 'Zahlungen',
    pricing: 'Preise',
    blog: 'Blog',
    helpAndSupport: 'Hilfe und Support',
    signIn: 'Anmelden',

    // Language Switcher
    changeLanguage: 'Sprache ändern',

    // General
    seeMore: 'Mehr sehen',

    // Hero Section
    heroTitle: 'Die innovative Software für Salons und Spas',
    heroSubtitle: 'Die All-in-One-Plattform für Salons und Kunden – mit flexiblen Abos, Buchungen und smarten Tools.',
    getStarted: 'Jetzt loslegen',
    watchIntro: 'Einführung ansehen',
    heroAlt: 'Salon Buchungssoftware',

    // Service Categories
    serviceCategoriesTitle: 'Entdecken Sie Top-Beauty-Dienstleistungen',
    serviceCategoriesSubtitle: 'Finden Sie die perfekte Dienstleistung für sich, von Haarschnitten bis hin zu Wellness-Behandlungen.',
    searchServicesPlaceholder: 'Dienstleistungen suchen...',
    serviceCategoriesList: [
      { name: "Salon", imgSrc: "https://placehold.co/300x250", hint: "salon chair" },
      { name: "Barber", imgSrc: "https://placehold.co/300x251", hint: "barber tools" },
      { name: "Haarfarbe", imgSrc: "https://placehold.co/300x252", hint: "hair dye" },
      { name: "Styling", imgSrc: "https://placehold.co/300x253", hint: "hairstyle" },
    ],

    // Featured Salons
    featuredSalonsTitle: "Unsere Top Salons",
    featuredSalonsSubtitle: "Entdecken Sie von unserem Team handverlesene Salons, die für ihren außergewöhnlichen Service und ihre Qualität bekannt sind.",
    topSalon: "Top Salon",
    featuredSalonsList: [
       {
        name: "Luxury Cuts",
        location: "Stadtzentrum",
        imgSrc: "https://placehold.co/400x250",
        hint: "luxury salon interior",
        rating: 5.0,
        reviews: 215,
        services: [
            { name: "Exklusiver Haarschnitt", type: "base", price: 0 },
            { name: "Farbkorrektur", type: "extra", price: 150 },
            { name: "Keratin-Behandlung", type: "extra", price: 200 }
        ]
      },
      {
        name: "The Modern Barber",
        location: "Kreativviertel",
        imgSrc: "https://placehold.co/400x250",
        hint: "modern barber smiling",
        rating: 4.9,
        reviews: 189,
        services: [
            { name: "Klassischer Haarschnitt", type: "base", price: 0 },
            { name: "Premium Bartpflege", type: "base", price: 0 },
            { name: "Gesichtsbehandlung", type: "extra", price: 45 }
        ]
      },
      {
        name: "Colorista Studio",
        location: "Altstadt",
        imgSrc: "https://placehold.co/400x250",
        hint: "hair color specialist",
        rating: 4.9,
        reviews: 150,
        services: [
            { name: "Haarschnitt & Styling", type: "base", price: 0 },
            { name: "Balayage", type: "extra", price: 120 },
            { name: "Olaplex-Behandlung", type: "extra", price: 50 }
        ]
      },
    ],

    // Trending and New Section
    newOnStyflex: "Neu bei Styflex",
    trending: "Trending",
    newSalonsList: [
        {
            name: "Debbie Beck - Nails & B...",
            location: "Rustenburgerweg 84, Heerhugo...",
            imgSrc: "https://placehold.co/400x250",
            hint: "nail salon interior",
            rating: 4.8,
            reviews: 4,
            category: "Nägel"
        },
        {
            name: "Ivan Martynov Hair",
            location: "Bermondsey, London",
            imgSrc: "https://placehold.co/400x250",
            hint: "modern hair salon",
            rating: 5.0,
            reviews: 26,
            category: "Schönheitssalon"
        },
        {
            name: "The Classic Cut",
            location: "Innenstadt",
            imgSrc: "https://placehold.co/400x250",
            hint: "classic barbershop",
            rating: 4.9,
            reviews: 112,
            category: "Barber"
        },
        {
            name: "Wellness Oase",
            location: "Kurviertel",
            imgSrc: "https://placehold.co/400x250",
            hint: "spa relaxing",
            rating: 4.8,
            reviews: 78,
            category: "Spa"
        }
    ],
    trendingSalonsList: [
        {
            name: "Ginis Nails",
            location: "Stadtbezirk 1",
            imgSrc: "https://placehold.co/400x250",
            hint: "pedicure chairs",
            rating: 5.0,
            reviews: 1876,
            category: "Nägel"
        },
        {
            name: "Retro 36 Barber",
            location: "Veldhoven, Veldh...",
            imgSrc: "https://placehold.co/400x250",
            hint: "retro barber chair",
            rating: 4.9,
            reviews: 436,
            category: "Barber"
        },
        {
            name: "Urban Hair",
            location: "Hafen",
            imgSrc: "https://placehold.co/400x250",
            hint: "urban hair salon",
            rating: 4.8,
            reviews: 502,
            category: "Salon"
        },
        {
            name: "Beauty Lounge",
            location: "Pempelfort",
            imgSrc: "https://placehold.co/400x250",
            hint: "elegant beauty lounge",
            rating: 4.9,
            reviews: 812,
            category: "Kosmetik"
        }
    ],


    // Benefits Section
    benefitsTitle: 'Warum StyFlex wählen?',
    benefitsSubtitle: 'Wir sind mehr als nur eine Buchungsplattform – wir sind Ihr Partner für Wachstum und Kundenbindung.',
    forEndCustomers: 'Für Endkunden',
    forSalons: 'Für Salons',
    customerBenefitsList: [
      { title: "Planbare und vergünstigte Services", text: "Regelmäßige Beauty-Leistungen zu festen, reduzierten Preisen, ohne Überraschungen – ähnlich wie bei Netflix oder Spotify." },
      { title: "Flexibilität und Komfort", text: "Jederzeit buchbare Termine per App, Zeitersparnis durch digitale Plattform, stabile Preise in einer digitalisierten Gesellschaft." },
      { title: "Upselling und Treueprogramm", text: "Rabatte auf Zusatzleistungen (komplexere Services), Treuepunkte für Gratisleistungen." },
      { title: "Nachhaltigkeitsoption", text: "Green-Zuschlag für CO₂-Kompensation, umweltfreundlich." },
    ],
    salonBenefitsList: [
      { title: "Langfristige Kundenbindung", text: "Abo-Modell sichert wiederkehrende Kunden und stabile Auslastung, reduziert Leerlauf." },
      { title: "Digitale Tools", text: "Terminmanagement, Kundendatenanalyse, Marketingkampagnen und Umsatzoptimierung – Salons werden technisch modernisiert und operativ aufgewertet." },
      { title: "Höhere Sichtbarkeit", text: "Premium Badges für bessere Ranking in der App, mehr Buchungen." },
      { title: "Umsatzsteigerung", text: "Provisionen von Abo-Kunden, Upselling durch Zusatzleistungen, Marketingunterstützung." },
    ],

    // Platform Section
    platformTitle: 'Eine innovative Plattform für alle',
    platformSubtitle: 'Wir kombinieren Abos mit NFC-Integration und KI-Tools, um die Beauty-Branche neu zu definieren.',
    platforms: [
      {
        title: "Salon",
        description: "Für Friseursalons, die mehr Kunden erreichen möchten.",
        imgSrc: "https://placehold.co/400x300",
        hint: "salon interior"
      },
      {
        title: "Barber",
        description: "Für Barbershops, die moderne Buchungslösungen suchen.",
        imgSrc: "https://placehold.co/400x301",
        hint: "barber shop"
      },
      {
        title: "Kunden",
        description: "Für Kunden, die einfach und schnell Termine buchen möchten.",
        imgSrc: "https://placehold.co/400x302",
        hint: "customer smiling"
      }
    ],

    // Industry Choice
    industryChoiceTitle: 'Die bevorzugte Wahl der Branche',
    industryChoiceSubtitle: 'Wir sind die führende Plattform für Salons und Spas. Unsere Bemühungen, die beste Buchungssoftware aufzubauen und Kunden ein einzigartiges Erlebnis zu bieten, finden in der Branche höchste Anerkennung.',
    moreCustomers: 'Mehr Kunden',
    moreCustomersText: 'Gewinne neue Kunden und verwandle sie in Stammgäste – auf der führenden Plattform für die Beauty-Branche. Tag für Tag.',
    testimonialAlt: 'Salon-Testimonial',
    testimonialsList: [
        {
            quote: "StyFlex hat unseren Salon revolutioniert. Wir haben mehr Kunden als je zuvor!",
            author: "– Glam Studio Altstadt",
            imgSrc: "https://placehold.co/400x200",
            hint: "happy customer"
        },
        {
            quote: "Als Kundin liebe ich die Flexibilität. Endlich kann ich meine Termine so planen, wie es für mich am besten passt.",
            author: "– Maria S., StyFlex Nutzerin",
            imgSrc: "https://placehold.co/400x200",
            hint: "woman smiling"
        },
        {
            quote: "Die Plattform ist unglaublich benutzerfreundlich und hat unseren administrativen Aufwand halbiert.",
            author: "– The Modern Barber",
            imgSrc: "https://placehold.co/400x200",
            hint: "barber at work"
        },
    ],

    // Payments Section
    paymentsTitle: 'Steigere deinen Umsatz mit Zahlungen',
    paymentsSubtitle: 'Nutze die Vorteile von sicheren und einfachen Zahlungen direkt über StyFlex.',
    paymentAlt: 'Salon-Zahlung',
    paymentFeaturesList: [
        "Akzeptiere Zahlungen schnell und sicher",
        "Integrierte Lösung für deinen Salon",
        "Keine zusätzlichen Gebühren",
    ],

    // Management Section
    managementTitle: 'Was wir verändern',
    managementSubtitle: 'Wir transformieren das klassische Geschäftsmodell der Branche hin zu planbaren, abonnementbasierten Services.',
    bookings: 'Buchungen',
    bookingsText: 'Verwalte Termine einfach und effizient.',
    customers: 'Kunden',
    customersText: 'Behalte den Überblick über deine Kundenbasis.',
    revenue: 'Umsatz',
    revenueText: 'Steigere deinen Umsatz mit unseren Tools.',

    // Subscriptions Section
    subscriptionsTitle: 'Vergleiche unsere Jahres-Abonnements',
    subscriptionsSubtitle: 'Wähle das perfekte Abonnement für deine Bedürfnisse.',
    features: 'Merkmale',
    basic: 'Basic',
    premium: 'Premium',
    pro: 'Pro',
    priceMonthly: 'Preis (monatlich)',
    priceYearly: 'Preis (jährlich, 10 % Rabatt)',
    basicServicesPerMonth: 'Anzahl der Basisleistungen/Monat',
    discountOnAdditionalServices: 'Rabatt auf Zusatzleistungen',
    chooseBasic: 'Basic wählen',
    choosePremium: 'Premium wählen',
    choosePro: 'Pro wählen',

    // Comparison Section
    comparisonTitle: 'StyFlex Abonnement vs. Herkömmlicher Friseur',
    comparisonSubtitle: 'Wie schneidet StyFlex im Vergleich zu einem herkömmlichen Friseurbesuch ohne Abo ab? (Basisleistungen: 30–40 € pro Besuch)',
    styflexBasicYearly: 'StyFlex Basic (Jährlich)',
    styflexPremiumYearly: 'StyFlex Premium (Jährlich)',
    styflexProYearly: 'StyFlex Pro (Jährlich)',
    traditionalHairdresserVisits: 'Herkömmliche Friseurbesuche',
    costPerYear: 'Kosten pro Jahr',
    month: 'Monat',
    numberOfBasicServices: 'Anzahl der Basisleistungen',
    if1VisitPerMonth: 'bei 1 Besuch pro Monat',
    costPerBasicService: 'Kosten pro Basisleistung',
    none: 'Keine',
    loyaltyProgram: 'Treueprogramm',
    yes: 'Ja',
    rarely: 'Selten',
    additionalBenefits: 'Zusätzliche Vorteile',
    basicBenefits: 'Green-Option, einfache Buchung',
    premiumBenefits: 'Bessere Zeiten, mehr Leistungen',
    proBenefits: 'Priorität, höchste Rabatte',
    
    // VIP Service
    vipTitle: 'Exklusiver VIP Service',
    vipSubtitle: 'Exklusive mobile Beauty-Dienstleistungen mit einer 40% Provisionsstruktur – ohne Zahlungsgebühren.',
    vipFeaturesList: [
      "On-Demand Haar- und Kosmetikdienstleistungen",
      "Express-Styling für Events",
      "Private Wellness-Behandlungen",
    ],
    bookVipService: 'VIP Service buchen',
    vipAlt: 'VIP Service',

    // NFC Cards Section
    nfcTitle: 'Smart NFC Cards',
    nfcSubtitle: 'Check-in mühelos in den Top-Salons deiner Stadt.',
    standardCard: 'Standard (PVC)',
    standardCardText: 'Langlebig für nahtlose Check-ins.',
    orderStandard: 'Standard bestellen',
    premiumCard: 'Premium (Bambus)',
    premiumCardText: 'Umweltfreundlich und stilvoll.',
    orderPremium: 'Premium bestellen',
    proCard: 'Pro (Metal)',
    proCardText: 'Luxuriös und exklusiv.',
    orderPro: 'Pro bestellen',

    // Shop Section
    shopTitle: 'Entdecke unsere Beauty Essentials',
    shopSubtitle: 'Premium-Produkte von Top-Marken. Kaufe 3, erhalte das günstigste gratis!',
    products: [
      {
        name: "Wella Organic Shampoo",
        brand: "Von Wella Professionals",
        price: "€24.99",
        description: "Nachhaltiges Shampoo.",
        imgSrc: "https://placehold.co/400x310",
        hint: "shampoo bottle"
      },
      {
        name: "Schwarzkopf Styling Gel",
        brand: "Von Schwarzkopf",
        price: "€19.99",
        description: "Langanhaltender Halt.",
        imgSrc: "https://placehold.co/400x311",
        hint: "hair gel"
      },
      {
        name: "Nivea Facial Cleanser",
        brand: "Von Nivea",
        price: "€29.99",
        description: "Sanfte Reinigung.",
        imgSrc: "https://placehold.co/400x312",
        hint: "face cleanser"
      },
    ],
    addToCart: 'In den Warenkorb',

    // Salons Section
    salonsTitle: "Entdecke Premier Salons",
    salonsSubtitle: "Buchen Sie bei erstklassigen Salons in Ihrer Nähe.",
    searchSalonsPlaceholder: "Suche nach Name, Ort oder Service...",
    bookNow: "Jetzt buchen",
    premiumBadgeProgram: "Premium Badge Programm",
    premiumBadgeSubtitle: "Hebe deinen Salon mit unserem Badge-System hervor.",
    standardBadge: "Standard Badge",
    standardBadgeText: "Verliehen bei Anmeldung.",
    standardBadgeFeatures: [
        "Sichtbar in der App",
        "60% Provision auf Zusatzleistungen"
    ],
    premiumBadge: "Premium Badge",
    premiumBadgeText: "Erhalte nach 3 Monaten (€49.99 Gebühr).",
    premiumBadgeFeatures: [
        '"Empfohlen von StyFlex"',
        "70% Provision auf Zusatzleistungen",
        "Zugang zu exklusiven Events"
    ],
    bookAppointmentAt: "Termin buchen bei",
    bookingStep1: "Service",
    bookingStep2: "Datum",
    bookingStep3: "Zeit",
    bookingStep4: "Bestätigen",
    chooseService: "1. Dienstleistung wählen",
    chooseDate: "2. Datum für {service} wählen",
    chooseTime: "3. Uhrzeit für {service} am {date} wählen",
    confirmBooking: "4. Buchung bestätigen",
    bookWithBinding: "Jetzt verbindlich buchen",
    bookingSuccessful: "Buchung erfolgreich!",
    bookingThanks: "Vielen Dank! Dein Termin ist bestätigt. Du erhältst in Kürze eine Bestätigungs-E-Mail.",
    salon: "Salon",
    service: "Dienstleistung",
    date: "Datum",
    time: "Uhrzeit",
    newBooking: "Neue Buchung",
    cancelBooking: "Buchung abbrechen",
    today: "Heute",
    tomorrow: "Morgen",
    dayAfterTomorrow: "Übermorgen",
    nextWeek: "Nächste Woche",
    reviews: "Bewertungen",

    // FAQ Section
    faqTitle: 'Häufig gestellte Fragen',
    faqList: [
        {
            question: "Was macht StyFlex zur führenden Plattform für Friseursalons?",
            answer: "StyFlex bietet eine einfache Buchungsplattform, exklusive Vorteile für Salons und ein nahtloses Erlebnis für Kunden."
        },
        {
            question: "Wie hilft StyFlex meinem Salon zu wachsen?",
            answer: "Wir bringen neue Kunden, bieten Werbemöglichkeiten und helfen dir, deinen Umsatz mit unserem Premium Badge Programm zu steigern."
        },
        {
            question: "Gibt es versteckte Kosten?",
            answer: "Nein, StyFlex ist transparent. Alle Gebühren werden klar kommuniziert, und es gibt keine versteckten Kosten."
        },
        {
            question: "Wie bekommen Salons Geld von den Abo-Plänen?",
            answer: "Salons erhalten Provisionen aus den Abo-Einnahmen: Bei Abo-Buchungen in ihrem Salon fließt ein Anteil (z. B. 85-95%, abhängig vom Badge-Status) direkt an sie. Zusätzlich verdienen sie an Upselling (Zusatzleistungen wie Färben oder Styling) und Premium-Badges (€49.99 Gebühr für höhere Provisionen und Sichtbarkeit)."
        },
        {
            question: "Wie generiert Styflex Einkommen?",
            answer: "Styflex verdient durch: Abo-Gebühren von Endkunden, Provisionsanteile (5–15%) auf Abo-Buchungen und Zusatzleistungen in Salons, Badge-Gebühren von Salons, NFC-Karten-Verkauf, Provisionen von VIP-Services (€300–1000 pro Service) und Anteile am Green-Zuschlag."
        },
    ],

    // Contact Section
    contactUs: 'Kontaktieren Sie uns',
    contactSubtitle: 'Hast du Fragen oder möchtest du mehr über StyFlex erfahren? Wir sind hier, um dir zu helfen!',
    contactDetails: 'Kontaktdaten',
    email: 'E-Mail',
    phone: 'Telefon',
    address: 'Adresse',
    sendMessage: 'Sende uns eine Nachricht',
    name: 'Name',
    message: 'Nachricht',
    send: 'Senden',
    
    // Footer
    footerSlogan: 'Flexible Beauty-Abos.',
    company: 'Unternehmen',
    aboutUs: 'Über uns',
    careers: 'Karriere',
    legal: 'Rechtliches',
    privacy: 'Datenschutz',
    terms: 'AGB',
    imprint: 'Impressum',
    followUs: 'Folge uns',

    // About Us Page
    aboutUsTitle: "Unsere Vision für die Zukunft der Beauty-Branche",
    ourMissionTitle: "Unsere Mission: Flexibilität und Wachstum",
    ourMissionText: "Styflex ist eine zukunftsorientierte, digitale Plattform, die Kunden und Beauty-Dienstleister (z. B. Friseure, Salons) effektiv verbindet. Im Kern bietet sie ein mehrstufiges Abonnement-Modell für regelmäßige Beauty- und Friseur-Services zu planbaren, vergünstigten Konditionen. Dies umfasst Terminbuchung, Kundendatenanalyse, Marketingtools und Umsatzoptimierung für Salons, mit Fokus auf Flexibilität, Zeitersparnis und Komfort in einer digitalisierten Gesellschaft.",
    whatMakesUsUniqueTitle: "Was uns einzigartig macht",
    whatMakesUsUniqueText: "Im Gegensatz zu klassischen Buchungsplattformen (z. B. Treatwell oder Termin.de) geht Styflex über bloße Terminvermittlung hinaus: Es integriert ein Abo-Modell für langfristige Kundenbindung und stabile Auslastung für Salons, ähnlich wie Netflix oder Spotify in anderen Branchen. Zusätzlich bietet es digitale Tools für Salons (z. B. Terminmanagement, Analysen), Green-Optionen für Nachhaltigkeit und VIP-Services für exklusive Erlebnisse. Keine versteckten Gebühren, Fokus auf finanzielle Transparenz und operative Modernisierung machen es einzigartig.",
    ourInnovationTitle: "Unsere Innovation: Technologie trifft Beauty",
    ourInnovationText: "Styflex ist innovativ durch die Kombination von Abonnement-Modell, NFC/Wallet-Integration für nahtlose Check-ins und KI-basierte Tools (z. B. Umsatzoptimierung, Marketingkampagnen). Es transformiert die traditionelle Branche, indem es Kunden stabile Preise und Flexibilität bietet, während Salons durch Datenanalyse und Premium-Badges (für höhere Sichtbarkeit) wachsen. Die Green-Option (CO₂-Kompensation) und NFC-Karten (PVC, Bambus, Metall) machen es umweltfreundlich und tech-savvy, mit Skalierbarkeit für EU-Expansion.",
    howWeChangeTheIndustryTitle: "Wie wir die Branche verändern",
    howWeChangeTheIndustryText: "Styflex ändert das klassische Geschäftsmodell der Beauty- und Friseurbranche fundamental, indem es von spontanen, variablen Besuchen zu planbaren, abonnementsbasierten Services wechselt. Wir reduzieren Leerlauf in Salons, steigern Kundenbindung durch Treuepunkte und Rabatte, fördern Nachhaltigkeit und digitalisieren den Sektor. Dadurch werden Beauty-Salons nicht nur technisch modernisiert, sondern operativ aufgewertet, was zu mehr Effizienz, Umsatz und Zufriedenheit für alle Beteiligten führt.",

  },
  en: {
    // Header
    navLinks: [
      { href: '/about-us', label: 'About Us', auth: false },
      { href: '#abos', label: 'Subscriptions', auth: false },
      { href: '#vip', label: 'VIP', auth: false },
      { href: '/vip-stylists', label: 'VIP Stylists', auth: false },
      { href: '#salons', label: 'Salons', auth: false },
      { href: '#shop', label: 'Shop', auth: false },
      { href: '/dashboard', label: 'Dashboard', auth: true },
      { href: '/bookings', label: 'Bookings', auth: true },
    ],
    forBusinesses: 'For Businesses',
    signInOrRegister: 'Sign in or register',
    home: 'Home',
    payments: 'Payments',
    pricing: 'Pricing',
    blog: 'Blog',
    helpAndSupport: 'Help and Support',
    signIn: 'Sign In',

    // Language Switcher
    changeLanguage: 'Change language',
    
    // General
    seeMore: 'See More',

    // Hero Section
    heroTitle: 'The Innovative Software for Salons and Spas',
    heroSubtitle: 'The all-in-one platform for salons and customers—with flexible subscriptions, bookings, and smart tools.',
    getStarted: 'Get Started',
    watchIntro: 'Watch Intro',
    heroAlt: 'Salon Booking Software',

    // Service Categories
    serviceCategoriesTitle: 'Discover Top Beauty Services',
    serviceCategoriesSubtitle: 'Find the perfect service for you, from haircuts to wellness treatments.',
    searchServicesPlaceholder: 'Search services...',
    serviceCategoriesList: [
      { name: "Salon", imgSrc: "https://placehold.co/300x250", hint: "salon chair" },
      { name: "Barber", imgSrc: "https://placehold.co/300x251", hint: "barber tools" },
      { name: "Hair Color", imgSrc: "https://placehold.co/300x252", hint: "hair dye" },
      { name: "Styling", imgSrc: "https://placehold.co/300x253", hint: "hairstyle" },
    ],

    // Featured Salons
    featuredSalonsTitle: "Our Top Salons",
    featuredSalonsSubtitle: "Discover salons handpicked by our team, known for their exceptional service and quality.",
    topSalon: "Top Salon",
    featuredSalonsList: [
      {
        name: "Luxury Cuts",
        location: "City Center",
        imgSrc: "https://placehold.co/400x250",
        hint: "luxury salon interior",
        rating: 5.0,
        reviews: 215,
        services: [
            { name: "Exclusive Haircut", type: "base", price: 0 },
            { name: "Color Correction", type: "extra", price: 150 },
            { name: "Keratin Treatment", type: "extra", price: 200 }
        ]
      },
      {
        name: "The Modern Barber",
        location: "Creative District",
        imgSrc: "https://placehold.co/400x250",
        hint: "modern barber smiling",
        rating: 4.9,
        reviews: 189,
         services: [
            { name: "Classic Haircut", type: "base", price: 0 },
            { name: "Premium Beard Trim", type: "base", price: 0 },
            { name: "Facial Treatment", type: "extra", price: 45 }
        ]
      },
      {
        name: "Colorista Studio",
        location: "Old Town",
        imgSrc: "https://placehold.co/400x250",
        hint: "hair color specialist",
        rating: 4.9,
        reviews: 150,
        services: [
            { name: "Haircut & Styling", type: "base", price: 0 },
            { name: "Balayage", type: "extra", price: 120 },
            { name: "Olaplex Treatment", type: "extra", price: 50 }
        ]
      },
    ],

     // Trending and New Section
    newOnStyflex: "New on Styflex",
    trending: "Trending",
    newSalonsList: [
        {
            name: "Debbie Beck - Nails & B...",
            location: "Rustenburgerweg 84, Heerhugo...",
            imgSrc: "https://placehold.co/400x250",
            hint: "nail salon interior",
            rating: 4.8,
            reviews: 4,
            category: "Nails"
        },
        {
            name: "Ivan Martynov Hair",
            location: "Bermondsey, London",
            imgSrc: "https://placehold.co/400x250",
            hint: "modern hair salon",
            rating: 5.0,
            reviews: 26,
            category: "Beauty Salon"
        },
        {
            name: "The Classic Cut",
            location: "City Center",
            imgSrc: "https://placehold.co/400x250",
            hint: "classic barbershop",
            rating: 4.9,
            reviews: 112,
            category: "Barber"
        },
        {
            name: "Wellness Oasis",
            location: "Spa District",
            imgSrc: "https://placehold.co/400x250",
            hint: "spa relaxing",
            rating: 4.8,
            reviews: 78,
            category: "Spa"
        }
    ],
    trendingSalonsList: [
        {
            name: "Ginis Nails",
            location: "District 1",
            imgSrc: "https://placehold.co/400x250",
            hint: "pedicure chairs",
            rating: 5.0,
            reviews: 1876,
            category: "Nails"
        },
        {
            name: "Retro 36 Barber",
            location: "Veldhoven, Veldh...",
            imgSrc: "https://placehold.co/400x250",
            hint: "retro barber chair",
            rating: 4.9,
            reviews: 436,
            category: "Barber"
        },
        {
            name: "Urban Hair",
            location: "Harbor",
            imgSrc: "https://placehold.co/400x250",
            hint: "urban hair salon",
            rating: 4.8,
            reviews: 502,
            category: "Salon"
        },
        {
            name: "Beauty Lounge",
            location: "Pempelfort",
            imgSrc: "https://placehold.co/400x250",
            hint: "elegant beauty lounge",
            rating: 4.9,
            reviews: 812,
            category: "Cosmetics"
        }
    ],

    // Benefits Section
    benefitsTitle: 'Why Choose StyFlex?',
    benefitsSubtitle: "We are more than just a booking platform – we are your partner for growth and customer loyalty.",
    forEndCustomers: 'For End Customers',
    forSalons: 'For Salons',
    customerBenefitsList: [
        { title: "Plannable and Discounted Services", text: "Regular beauty services at fixed, reduced prices, with no surprises—similar to Netflix or Spotify." },
        { title: "Flexibility and Convenience", text: "Book appointments anytime via the app, save time with a digital platform, and enjoy stable prices in a digitized society." },
        { title: "Upselling and Loyalty Program", text: "Discounts on additional services (more complex services) and earn loyalty points for free services." },
        { title: "Sustainability Option", text: "Green surcharge for CO₂ compensation, environmentally friendly." },
    ],
    salonBenefitsList: [
        { title: "Long-term Customer Loyalty", text: "The subscription model ensures recurring customers and stable utilization, reducing idle time." },
        { title: "Digital Tools", text: "Appointment management, customer data analysis, marketing campaigns, and revenue optimization—salons are technically modernized and operationally enhanced." },
        { title: "Higher Visibility", text: "Premium Badges for a better ranking in the app, leading to more bookings." },
        { title: "Revenue Increase", text: "Commissions from subscription customers, upselling through additional services, and marketing support." },
    ],

    // Platform Section
    platformTitle: 'One Platform for Everyone',
    platformSubtitle: 'We combine subscriptions with NFC integration and AI-based tools to redefine the beauty industry.',
    platforms: [
      {
        title: "Salon",
        description: "For hair salons that want to reach more customers.",
        imgSrc: "https://placehold.co/400x300",
        hint: "salon interior"
      },
      {
        title: "Barber",
        description: "For barbershops looking for modern booking solutions.",
        imgSrc: "https://placehold.co/400x301",
        hint: "barber shop"
      },
      {
        title: "Customers",
        description: "For customers who want to book appointments easily and quickly.",
        imgSrc: "https://placehold.co/400x302",
        hint: "customer smiling"
      }
    ],

    // Industry Choice
    industryChoiceTitle: "The Industry's Preferred Choice",
    industryChoiceSubtitle: "We are the leading platform for salons and spas. Our efforts to build the best booking software and provide customers with a unique experience are highly recognized in the industry.",
    moreCustomers: 'More Customers',
    moreCustomersText: 'Gain new customers and turn them into regulars – on the leading platform for the beauty industry. Day after day.',
    testimonialAlt: 'Salon Testimonial',
    testimonialsList: [
        {
            quote: "StyFlex has revolutionized our salon. We have more customers than ever before!",
            author: "– Glam Studio Old Town",
            imgSrc: "https://placehold.co/400x200",
            hint: "happy customer"
        },
        {
            quote: "As a customer, I love the flexibility. I can finally schedule my appointments in a way that works best for me.",
            author: "– Maria S., StyFlex User",
            imgSrc: "https://placehold.co/400x200",
            hint: "woman smiling"
        },
        {
            quote: "The platform is incredibly user-friendly and has cut our administrative workload in half.",
            author: "– The Modern Barber",
            imgSrc: "https://placehold.co/400x200",
            hint: "barber at work"
        },
    ],
    
    // Payments Section
    paymentsTitle: 'Increase Your Revenue with Payments',
    paymentsSubtitle: 'Take advantage of secure and easy payments directly through StyFlex.',
    paymentAlt: 'Salon Payment',
    paymentFeaturesList: [
        "Accept payments quickly and securely",
        "Integrated solution for your salon",
        "No additional fees",
    ],
    
    // Management Section
    managementTitle: 'What We Change',
    managementSubtitle: 'We transform the industry’s classic business model towards plannable, subscription-based services.',
    bookings: 'Bookings',
    bookingsText: 'Manage appointments easily and efficiently.',
    customers: 'Customers',
    customersText: 'Keep an overview of your customer base.',
    revenue: 'Revenue',
    revenueText: 'Increase your revenue with our tools.',

    // Subscriptions Section
    subscriptionsTitle: 'Compare Our Annual Subscriptions',
    subscriptionsSubtitle: 'Choose the perfect subscription for your needs.',
    features: 'Features',
    basic: 'Basic',
    premium: 'Premium',
    pro: 'Pro',
    priceMonthly: 'Price (monthly)',
    priceYearly: 'Price (yearly, 10% discount)',
    basicServicesPerMonth: 'Number of basic services/month',
    discountOnAdditionalServices: 'Discount on additional services',
    chooseBasic: 'Choose Basic',
    choosePremium: 'Choose Premium',
    choosePro: 'Choose Pro',

    // Comparison Section
    comparisonTitle: 'StyFlex Subscription vs. Traditional Hairdresser',
    comparisonSubtitle: 'How does StyFlex compare to a traditional hairdresser visit without a subscription? (Basic services: €30–€40 per visit)',
    styflexBasicYearly: 'StyFlex Basic (Yearly)',
    styflexPremiumYearly: 'StyFlex Premium (Yearly)',
    styflexProYearly: 'StyFlex Pro (Yearly)',
    traditionalHairdresserVisits: 'Traditional Hairdresser Visits',
    costPerYear: 'Cost per year',
    month: 'month',
    numberOfBasicServices: 'Number of basic services',
    if1VisitPerMonth: 'if 1 visit per month',
    costPerBasicService: 'Cost per basic service',
    none: 'None',
    loyaltyProgram: 'Loyalty Program',
    yes: 'Yes',
    rarely: 'Rarely',
    additionalBenefits: 'Additional Benefits',
    basicBenefits: 'Green option, easy booking',
    premiumBenefits: 'Better times, more services',
    proBenefits: 'Priority, highest discounts',

    // VIP Service
    vipTitle: 'Exclusive VIP Service',
    vipSubtitle: 'Exclusive mobile beauty services with a 40% commission structure – no payment fees.',
    vipFeaturesList: [
      "On-demand hair and cosmetic services",
      "Express styling for events",
      "Private wellness treatments",
    ],
    bookVipService: 'Book VIP Service',
    vipAlt: 'VIP Service',

    // NFC Cards Section
    nfcTitle: 'Smart NFC Cards',
    nfcSubtitle: 'Check in effortlessly at top salons in your city.',
    standardCard: 'Standard (PVC)',
    standardCardText: 'Durable for seamless check-ins.',
    orderStandard: 'Order Standard',
    premiumCard: 'Premium (Bamboo)',
    premiumCardText: 'Eco-friendly and stylish.',
    orderPremium: 'Order Premium',
    proCard: 'Pro (Metal)',
    proCardText: 'Luxurious and exclusive.',
    orderPro: 'Order Pro',
    
    // Shop Section
    shopTitle: "Discover Our Beauty Essentials",
    shopSubtitle: "Premium products from top brands. Buy 3, get the cheapest one free!",
    products: [
      {
        name: "Wella Organic Shampoo",
        brand: "By Wella Professionals",
        price: "€24.99",
        description: "Sustainable shampoo.",
        imgSrc: "https://placehold.co/400x310",
        hint: "shampoo bottle"
      },
      {
        name: "Schwarzkopf Styling Gel",
        brand: "By Schwarzkopf",
        price: "€19.99",
        description: "Long-lasting hold.",
        imgSrc: "https://placehold.co/400x311",
        hint: "hair gel"
      },
      {
        name: "Nivea Facial Cleanser",
        brand: "By Nivea",
        price: "€29.99",
        description: "Gentle cleansing.",
        imgSrc: "https://placehold.co/400x312",
        hint: "face cleanser"
      },
    ],
    addToCart: 'Add to Cart',

    // Salons Section
    salonsTitle: "Discover Premier Salons",
    salonsSubtitle: "Book at top-rated salons near you.",
    searchSalonsPlaceholder: "Search by name, location, or service...",
    bookNow: "Book Now",
    premiumBadgeProgram: "Premium Badge Program",
    premiumBadgeSubtitle: "Make your salon stand out with our badge system.",
    standardBadge: "Standard Badge",
    standardBadgeText: "Awarded upon registration.",
    standardBadgeFeatures: [
        "Visible in the app",
        "60% commission on additional services"
    ],
    premiumBadge: "Premium Badge",
    premiumBadgeText: "Receive after 3 months (€49.99 fee).",
    premiumBadgeFeatures: [
        '"Recommended by StyFlex"',
        "70% commission on additional services",
        "Access to exclusive events"
    ],
    bookAppointmentAt: "Book an appointment at",
    bookingStep1: "Service",
    bookingStep2: "Date",
    bookingStep3: "Time",
    bookingStep4: "Confirm",
    chooseService: "1. Choose a service",
    chooseDate: "2. Choose a date for {service}",
    chooseTime: "3. Choose a time for {service} on {date}",
    confirmBooking: "4. Confirm booking",
    bookWithBinding: "Book with obligation to pay",
    bookingSuccessful: "Booking successful!",
    bookingThanks: "Thank you! Your appointment is confirmed. You will receive a confirmation email shortly.",
    salon: "Salon",
    service: "Service",
    date: "Date",
    time: "Time",
    newBooking: "New Booking",
    cancelBooking: "Cancel Booking",
    today: "Today",
    tomorrow: "Tomorrow",
    dayAfterTomorrow: "Day after tomorrow",
    nextWeek: "Next week",
    reviews: "Reviews",

    // FAQ Section
    faqTitle: 'Frequently Asked Questions',
    faqList: [
      {
        question: "What makes StyFlex the leading platform for hair salons?",
        answer: "StyFlex offers a simple booking platform, exclusive benefits for salons, and a seamless experience for customers."
      },
      {
        question: "How does StyFlex help my salon grow?",
        answer: "We bring in new customers, offer advertising opportunities, and help you increase your revenue with our Premium Badge program."
      },
      {
        question: "Are there any hidden costs?",
        answer: "No, StyFlex is transparent. All fees are clearly communicated, and there are no hidden costs."
      },
      {
        question: "How do salons get money from the subscription plans?",
        answer: "Salons receive commissions from the subscription revenues: For subscription bookings in their salon, a share (e.g., 85-95%, depending on the badge status) goes directly to them. They also earn from upselling (additional services like coloring or styling) and Premium Badges (€49.99 fee for higher commissions and visibility)."
      },
      {
        question: "How does Styflex generate income?",
        answer: "Styflex earns through: Subscription fees from end customers, commission shares (5–15%) on subscription bookings and additional services in salons, badge fees from salons, NFC card sales, commissions from VIP services (€300–1000 per service), and a share of the Green surcharge."
      },
    ],

    // Contact Section
    contactUs: 'Contact Us',
    contactSubtitle: 'Do you have questions or want to learn more about StyFlex? We are here to help you!',
    contactDetails: 'Contact Details',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    sendMessage: 'Send us a message',
    name: 'Name',
    message: 'Message',
    send: 'Send',
    
    // Footer
    footerSlogan: 'Flexible beauty subscriptions.',
    company: 'Company',
    aboutUs: 'About Us',
    careers: 'Careers',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    imprint: 'Imprint',
    followUs: 'Follow us',

     // About Us Page
    aboutUsTitle: "Our Vision for the Future of the Beauty Industry",
    ourMissionTitle: "Our Mission: Flexibility and Growth",
    ourMissionText: "Styflex is a forward-thinking digital platform that effectively connects customers and beauty service providers (e.g., hairdressers, salons). At its core, it offers a multi-tiered subscription model for regular beauty and hairdressing services at predictable, discounted rates. This includes appointment booking, customer data analysis, marketing tools, and revenue optimization for salons, with a focus on flexibility, time savings, and convenience in a digitized society.",
    whatMakesUsUniqueTitle: "What Makes Us Unique",
    whatMakesUsUniqueText: "Unlike classic booking platforms (e.g., Treatwell or Termin.de), Styflex goes beyond mere appointment scheduling: it integrates a subscription model for long-term customer loyalty and stable utilization for salons, similar to Netflix or Spotify in other industries. Additionally, it offers digital tools for salons (e.g., appointment management, analytics), green options for sustainability, and VIP services for exclusive experiences. No hidden fees, a focus on financial transparency, and operational modernization make it unique.",
    ourInnovationTitle: "Our Innovation: Technology Meets Beauty",
    ourInnovationText: "Styflex is innovative through its combination of a subscription model, NFC/Wallet integration for seamless check-ins, and AI-based tools (e.g., revenue optimization, marketing campaigns). It transforms the traditional industry by offering customers stable prices and flexibility, while salons grow through data analysis and premium badges (for higher visibility). The Green Option (CO₂ compensation) and NFC cards (PVC, bamboo, metal) make it environmentally friendly and tech-savvy, with scalability for EU expansion.",
    howWeChangeTheIndustryTitle: "How We Are Changing the Industry",
    howWeChangeTheIndustryText: "Styflex fundamentally changes the classic business model of the beauty and hairdressing industry by shifting from spontaneous, variable visits to plannable, subscription-based services. We reduce salon downtime, increase customer loyalty through loyalty points and discounts, promote sustainability, and digitize the sector. As a result, beauty salons are not only technically modernized but also operationally enhanced, leading to more efficiency, revenue, and satisfaction for all parties involved.",

  },
};

export type TranslationKey = keyof typeof translations.de;
