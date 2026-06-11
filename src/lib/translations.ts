export const translations = {
  de: {
    // General
    seeMore: 'Mehr sehen',
    error: 'Fehler',
    favorites: 'Favoriten',

    // Header
    navLinks: [
      { href: '/about-us', label: 'Über Uns', auth: false },
      { href: '/herrenhaarschnitte', label: 'Herrenhaarschnitte', auth: false },
      { href: '/damenfrisuren', label: 'Damenfrisuren', auth: false },
      { href: '/#abos', label: 'Abos', auth: false },
      { href: '/#vip', label: 'VIP', auth: false },
      { href: '/vip-stylists', label: 'VIP Stylisten', auth: false },
      { href: '/#salons', label: 'Salons', auth: false },
      { href: '/#shop', label: 'Shop', auth: false },
      { href: '/dashboard', label: 'Dashboard', auth: true },
      { href: '/bookings', label: 'Termine', auth: true },
      { href: '/identity-card', label: 'Ausweis', auth: true },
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
    
    // Auth Form
    authLoginTitle: 'Login',
    authRegisterTitle: 'Registrieren',
    authForgotPasswordTitle: 'Passwort zurücksetzen',
    authLoginDescription: 'Melde dich bei deinem Konto an.',
    authRegisterDescription: 'Erstelle einen neuen Account.',
    authForgotPasswordDescription: 'Geben Sie Ihre E-Mail-Adresse ein, um einen Link zum Zurücksetzen zu erhalten.',
    authIAm: 'Ich bin ein',
    customer: 'Kunde',
    salon: 'Salon',
    admin: 'Admin',
    name: 'Name',
    email: 'E-Mail',
    password: 'Passwort',
    authConfirmPassword: 'Passwort bestätigen',
    authYourNamePlaceholder: 'Dein Name',
    authEmailPlaceholder: 'deine@email.com',
    authShowHidePassword: 'Passwort anzeigen/verbergen',
    authAccept: 'Ich akzeptiere die',
    terms: 'AGB',
    authForgotPasswordLink: 'Passwort vergessen?',
    authLoading: 'Wird geladen...',
    authNoAccountLink: 'Noch keinen Account? Registrieren',
    authHaveAccountLink: 'Bereits einen Account? Login',
    authBackToLogin: 'Zurück zum Login',
    authLoginSuccessTitle: 'Login erfolgreich',
    authLoginSuccessDescription: 'Willkommen zurück!',
    authRegisterSuccessTitle: 'Registrierung erfolgreich!',
    authRegisterSuccessDescription: "Wir haben Ihnen eine Bestätigungs-E-Mail gesendet. Bitte überprüfen Sie Ihr Postfach (und den Spam-Ordner), um Ihr Konto zu aktivieren.",
    authResetEmailSentTitle: "E-Mail zum Zurücksetzen gesendet",
    authResetEmailSentDescription: "Bitte überprüfen Sie Ihr Postfach und auch Ihren Spam-Ordner.",
    authPasswordMismatch: "Die Passwörter stimmen nicht überein.",
    authAcceptTerms: "Bitte akzeptiere die AGB.",


    // Hero Section
    heroTitle: 'StyFlex: Die innovative Software für Salons und Spas',
    heroSubtitle: 'Mehr als nur Buchen: Die erste Plattform mit flexiblen Beauty-Abos für Kunden, die Salons stabile Umsätze sichern.',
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
    benefitsTitle: 'Unsere Vorteile: Das Hansefit für Beauty',
    benefitsSubtitle: 'StyFlex ist mehr als eine Buchungsplattform. Wir sind das erste Abo-Modell, das Kunden die Freiheit eines Netzwerks bietet und Salons planbare Umsätze sichern.',
    forEndCustomers: 'Für Endkunden',
    forSalons: 'Für Salons',
    customerBenefitsList: [
      { title: "Ein Abo, viele Salons – wie bei Hansefit", text: "Genieße mit einer einzigen Mitgliedschaft Zugang zu einer Vielzahl von Top-Salons in deiner Stadt. Maximale Freiheit und Abwechslung." },
      { title: "Planbare Kosten, exklusive Vorteile", text: "Zahle einen festen monatlichen Beitrag für deine Beauty-Routine und profitiere von Rabatten auf Zusatzleistungen und einem attraktiven Treueprogramm." },
      { title: "Volle Flexibilität und Komfort", text: "Buche deine Termine jederzeit einfach per App. Kein Stress, keine Preisschwankungen – einfach pure Entspannung." },
      { title: "Nachhaltigkeit mit gutem Gefühl", text: "Unterstütze mit unserem optionalen Green-Zuschlag CO₂-Kompensation und trage zu einer nachhaltigeren Beauty-Branche bei." },
    ],
    salonBenefitsList: [
      { title: "Stabile Einnahmen durch das Abo-Netzwerk", text: "Werde Teil unseres Netzwerks und profitiere von einem stetigen Strom an Abo-Kunden, die für eine stabile Grundauslastung und planbare Umsätze sorgen." },
      { title: "Langfristige Kundenbindung", text: "Binde Kunden durch die Attraktivität des Abo-Modells langfristig an dich und verwandle sie in treue Stammgäste." },
      { title: "Smarte Tools für dein Wachstum", text: "Nutze unsere digitalen Werkzeuge für Kundendatenanalyse, gezielte Marketingkampagnen und eine optimierte Umsatzplanung." },
      { title: "Erhöhte Sichtbarkeit und Premium-Status", text: "Signalisiere höchste Qualität mit unserem Premium-Badge, verbessere dein Ranking in der App und ziehe mehr hochwertige Buchungen an." },
    ],

    // Dashboard Preview
    dashboardPreviewTitle: "Alles im Blick mit deinem Salon-Cockpit",
    dashboardPreviewSubtitle: "Verwalte deinen Salon so einfach wie nie zuvor. Unsere Software bietet dir tiefe Einblicke in deinen Erfolg und automatisiert deinen Alltag.",
    dashboardOverview: "Übersicht",
    dashboardOrders: "Buchungen",
    dashboardInventory: "Produkte",
    dashboardMessages: "Nachrichten",
    dashboardRevenue: "UMSATZ",
    dashboardOrdersCount: "TERMINE",
    dashboardAvgValue: "DURCHSCHN.",
    dashboardInquiries: "ANFRAGEN",
    
    // Customer Dashboard Preview
    customerPreviewTitle: "Dein persönliches Beauty-Cockpit",
    customerPreviewSubtitle: "Verwalte deine Abos, buche Termine in Sekunden und zeige deinen digitalen Ausweis direkt in der App vor.",
    customerDashboardBookings: "MEINE TERMINE",
    customerDashboardPoints: "TREUEPUNKTE",
    customerDashboardRemaining: "VERBLEIBEND",
    customerDashboardNext: "NÄCHSTER BESUCH",
    customerDashboardMembership: "Mitgliedschaft",
    customerDashboardAccount: "Konto",

    // Platform Section
    platformTitle: 'Eine innovative Plattform für alle',
    platformSubtitle: 'Wir sind die Ersten, die ein flexibles Abo-Modell für Friseurbesuche mit modernster Technologie verbinden.',
    platforms: [
      {
        title: "Salon",
        description: "Für Friseursalons, die mehr Kunden erreichen möchten.",
        imgSrc: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxCZWF1dHklMjBzYWxvbnN8ZW58MHx8fHwxNzY0MzMyMjc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        hint: "salon interior",
        href: "/for-salons"
      },
      {
        title: "Barber",
        description: "Für Barbershops, die moderne Buchungslösungen suchen.",
        imgSrc: "https://images.unsplash.com/photo-1536520002442-39764a41e987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxCYXJiZXJ8ZW58MHx8fHwxNzY0MzMzMDI0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        hint: "barber shop",
        href: "/for-barbers"
      },
      {
        title: "Kunden",
        description: "Für Kunden, die einfach und schnell Termine buchen möchten.",
        imgSrc: "https://images.unsplash.com/photo-1647140655214-e4a2d914971f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxCYXJiZXJzaG9wJTIwfGVufDB8fHx8MTc2NDMzMjQ0OXww&ixlib=rb-4.1.0&q=80&w=1080",
        hint: "customer smiling",
        href: "/for-customers"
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
    managementSubtitle: 'Wir ersetzen das alte Modell spontaner Besuche durch planbare, abonnementbasierte Services für Kunden, die Salons eine sichere Einnahmequelle bieten.',
    bookings: 'Buchungen',
    bookingsText: 'Verwalte Termine einfach und effizient.',
    customers: 'Kunden',
    customersText: 'Behalte den Überblick über deine Kundenbasis.',
    revenue: 'Umsatz',
    revenueText: 'Steigere deinen Umsatz mit unseren Tools.',

    // Subscriptions Section
    subscriptionsTitle: 'Vergleiche unsere Kunden-Abonnements',
    subscriptionsSubtitle: 'Wähle als Kunde das perfekte Abonnement für deine Bedürfnisse.',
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
    viewSubscriptions: 'Abos ansehen',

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
    withStyflexBasicYearly: 'mit StyFlex Basic (jährlich)',
    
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
    orderStandard: 'Order Standard',
    premiumCard: 'Premium (Bambus)',
    premiumCardText: 'Umweltfreundlich und stilvoll.',
    orderPremium: 'Order Premium',
    proCard: 'Pro (Metal)',
    proCardText: 'Luxuriös und exklusiv.',
    orderPro: 'Order Pro',
    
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
            answer: "StyFlex ist die erste Plattform, die ein flexibles Abo-Modell für Beauty-Services anbietet. Das sichert Salons planbare Einnahmen und Kunden faire Preise – eine Win-Win-Situation, die uns von reinen Buchungsportalen unterscheidet."
        },
        {
            question: "Wie hilft StyFlex meinem Salon zu wachsen?",
            answer: "Durch unser Abo-Modell gewinnen Sie loyale Stammkunden und sichern eine stabile Auslastung. Zusätzlich steigern Sie Ihre Sichtbarkeit durch unser Premium-Badge-Programm und nutzen unsere Marketing-Tools, um Ihren Umsatz zu maximieren."
        },
        {
            question: "Gibt es versteckte Kosten?",
            answer: "Noch keine, StyFlex ist transparent. Alle Gebühren werden klar kommuniziert, und es gibt keine versteckten Kosten."
        },
        {
            question: "Wie bekommen Salons Geld von den Abo-Plänen der Kunden?",
            answer: "Salons erhalten einen Großteil der Einnahmen: Bei Abo-Buchungen in ihrem Salon fließt ein Anteil von 85-95% (abhängig vom Badge-Status) direkt an sie. Zusätzlich verdienen sie an Upselling (Zusatzleistungen wie Färben oder Styling) und durch das Premium-Badge (€49.99 Gebühr für höhere Provisionen und Sichtbarkeit)."
        },
        {
            question: "Wie generiert Styflex Einkommen?",
            answer: "Styflex verdient durch: Abo-Gebühren von Kunden, einen kleinen Provisionsanteil (5–15%) auf Buchungen in den Salons, Badge-Gebühren von Salons, NFC-Karten-Verkauf und Provisionen auf exklusive VIP-Services."
        },
    ],

    // Contact Section
    contactUs: 'Kontaktieren Sie uns',
    contactSubtitle: 'Hast du Fragen oder möchtest du mehr über StyFlex erfahren? Wir sind hier, um dir zu helfen!',
    contactDetails: 'Kontaktdaten',
    phone: 'Telefon',
    address: 'Adresse',
    sendMessage: 'Sende uns eine Nachricht',
    message: 'Nachricht',
    send: 'Senden',
    
    // Footer
    footerSlogan: 'Flexible beauty subscriptions.',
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
    ourMissionTitle: "Unsere Mission: Die Beauty-Branche mit Kunden-Abos revolutionieren",
    ourMissionText: "Unsere Kernfunktion ist ein innovatives, mehrstufiges Abonnement-Modell für regelmäßige Beauty-Services, das sich an Endkunden richtet. Wir bieten planbare, vergünstigte Konditionen für Kunden und sichern Salons gleichzeitig einen stabilen, wiederkehrenden Umsatz – eine Win-Win-Situation, die weit über eine einfache Terminbuchung hinausgeht.",
    whatMakesUsUniqueTitle: "Was uns einzigartig macht: Das erste echte Abo-Modell für Kunden",
    whatMakesUsUniqueText: "Während klassische Plattformen nur Termine vermitteln, sind wir die Ersten, die ein echtes Abo-Modell wie bei Netflix oder Spotify für die Beauty-Branche etablieren. Das schafft langfristige Kundenbindung für Salons, indem es den Kunden einen unschlagbaren Mehrwert bietet. Gepaart mit smarten digitalen Tools für Salons und Green-Optionen definieren wir den Markt neu.",
    ourInnovationTitle: "Unsere Innovation: Technologie trifft wiederkehrenden Umsatz",
    ourInnovationText: "Unsere Innovation liegt in der Kombination des Abo-Modells mit moderner Technologie wie NFC/Wallet integration für nahtlose Check-ins. Während Kunden von stabilen Preisen profitieren, wachsen Salons durch planbare Einnahmen und datengestützte Analysen. Das ist die Zukunft – technisch fortsrittlich und wirtschaftlich nachhaltig.",
    howWeChangeTheIndustryTitle: "Wie wir die Branche verändern: Von Einzelterminen zu Partnerschaften",
    howWeChangeTheIndustryTitle: "Wie wir die Branche verändern: Von Einzelterminen zu Partnerschaften",
    howWeChangeTheIndustryText: "Wir transformieren das Geschäftsmodell fundamental: weg von unvorhersehbaren Einzelterminen hin zu planbaren, abonnementbasierten Kundenbeziehungen. Wir reduzieren Leerlauf, fördern Loyalität und digitalisieren den Sektor, was zu mehr Effizienz, stabilem Umsatz und echter Zufriedenheit auf beiden Seiten führt.",

    // Herrenhaarschnitte Page
    mensHaircutTitle: "Typische Preisspannen für Herrenhaarschnitte",
    mensHaircutSubtitle: "Ein Überblick über die gängigen Preise und what sie beeinflusst.",
    priceRangesTitle: "Preisspannen",
    influencingFactorsTitle: "Faktoren, die den Preis beeinflussen",
    mensHaircutPrices: [
        { name: "Einfacher Maschinenschnitt", price: "ab ca. 15 €" },
        { name: "Trockenhaarschnitt", price: "ab ca. 21-24 €" },
        { name: "Waschen, Schneiden, Föhnen/Stylen", price: "ca. 24-40 €" },
        { name: "Haarschnitt inklusive Bartrasur", price: "ab ca. 35-65 €" },
        { name: "Komplettpaket (Haarschnitt, Bartrasur, Styling)", price: "ca. 65 €" },
    ],
    factorSalonType: "Art des Salons",
    factorSalonTypeDesc: "Billiganbieter, Barbershops oder High-End-Salons",
    factorServiceType: "Art der Leistung",
    factorServiceTypeDesc: "Einfacher Schnitt vs. aufwendige Frisuren oder Farb-Services",
    factorDuration: "Dauer",
    factorDurationDesc: "Komplexe Schnitte oder zusätzliche Leistungen wie Bartrasur oder Kopfmassage",
    factorRegion: "Regionale Unterschiede",
    factorRegionDesc: "Preise können je nach Stadt oder Region variieren",
    styflexAdvantageTitle: "Der StyFlex-Vorteil",
    styflexAdvantageText: "Anstatt für jeden Haarschnitt einzeln zu zahlen, erhalten Sie mit unseren Abos einen unschlagbaren Preis pro Besuch.",
    styflexAdvantageConclusion: "Das ist die Freiheit und Ersparnis des 'Hansefit für Beauty'-Modells. Ein Preis, viele Möglichkeiten.",

    // Damenfrisuren Page
    womensHaircutTitle: "Typische Preisspannen für Damenfrisuren",
    womensHaircutSubtitle: "Ein Überblick über die gängigen Preise für verschiedene Dienstleistungen und was sie beeinflusst.",
    womensHaircutPrices: [
        { name: "Waschen, Schneiden, Föhnen", price: "45 € - 65 €" },
        { name: "Waschen und Föhnen (ohne Schnitt)", price: "21 € - 33 €" },
        { name: "Färben (Ansatz)", price: "ab 40 €" },
        { name: "Färben (komplett)", price: "ab 45 € (kurz) / 70 €+ (lang)" },
        { name: "Strähnchen (Folien/Painting/Balayage)", price: "25 € - 90 €+" },
        { name: "Dauerwelle", price: "80 € - 180 €" },
        { name: "Hochsteckfrisuren", price: "45 € - 100 €+" },
    ],
    factorHairLength: "Haarlänge",
    factorHairLengthDesc: "Längeres Haar erfordert mehr Zeit, Material und Farbe.",
    factorComplexity: "Dauer und Komplexität",
    factorComplexityDesc: "Aufwendige Techniken oder Farbveränderungen sind teurer.",
    factorProductQuality: "Qualität der Produkte",
    factorProductQualityDesc: "Salons mit hochwertigen Markenprodukten können höhere Preise haben.",
    factorLocation: "Standort des Salons",
    factorLocationDesc: "In größeren Städten sind die Preise oft höher.",
    factorStylistExperience: "Erfahrung des Stylisten",
    factorStylistExperienceDesc: "Erfahrene Stylisten können höhere Preise verlangen.",
    womensStyflexAdvantageText: "Vergessen Sie schwankende Preise. Mit einem StyFlex-Abo machen Sie selbst aufwendige Behandlungen wie Balayage oder komplette Farbveränderungen planbar und erschwinglich.",
    womensStyflexAdvantageConclusion: "Genießen Sie Top-Leistungen zu einem Bruchteil der üblichen Kosten. Das ist der 'Hansefit für Beauty'-Vorteil: Premium-Services, clever budgetiert.",


  },
  en: {
    // General
    seeMore: 'See More',
    error: 'Error',
    favorites: 'Favorites',

    // Header
    navLinks: [
      { href: '/about-us', label: 'About Us', auth: false },
      { href: '/herrenhaarschnitte', label: 'Men\'s Haircuts', auth: false },
      { href: '/damenfrisuren', label: 'Women\'s Haircuts', auth: false },
      { href: '/#abos', label: 'Subscriptions', auth: false },
      { href: '/#vip', label: 'VIP', auth: false },
      { href: '/vip-stylists', label: 'VIP Stylists', auth: false },
      { href: '/#salons', label: 'Salons', auth: false },
      { href: '/#shop', label: 'Shop', auth: false },
      { href: '/dashboard', label: 'Dashboard', auth: true },
      { href: '/bookings', label: 'Bookings', auth: true },
      { href: '/identity-card', label: 'ID Card', auth: true },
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
    
    // Auth Form
    authLoginTitle: 'Login',
    authRegisterTitle: 'Register',
    authForgotPasswordTitle: 'Reset Password',
    authLoginDescription: 'Log in to your account.',
    authRegisterDescription: 'Create a new account.',
    authForgotPasswordDescription: 'Enter your email address to receive a reset link.',
    authIAm: 'I am a',
    customer: 'Customer',
    salon: 'Salon',
    admin: 'Admin',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    authConfirmPassword: 'Confirm Password',
    authYourNamePlaceholder: 'Your Name',
    authEmailPlaceholder: 'your@email.com',
    authShowHidePassword: 'Show/Hide Password',
    authAccept: 'I accept the',
    terms: 'Terms and Conditions',
    authForgotPasswordLink: 'Forgot password?',
    authLoading: 'Loading...',
    authNoAccountLink: 'No account yet? Register',
    authHaveAccountLink: 'Already have an account? Login',
    authBackToLogin: 'Back to Login',
    authLoginSuccessTitle: 'Login Successful',
    authLoginSuccessDescription: 'Welcome back!',
    authRegisterSuccessTitle: 'Registration Successful!',
    authRegisterSuccessDescription: "We've sent you a confirmation email. Please check your inbox (and spam folder) to activate your account.",
    authResetEmailSentTitle: "Reset email sent",
    authResetEmailSentDescription: "Please check your inbox and also your spam folder.",
    authPasswordMismatch: "The passwords do not match.",
    authAcceptTerms: "Please accept the terms and conditions.",

    // Hero Section
    heroTitle: 'StyFlex: The Innovative Software for Salons and Spas',
    heroSubtitle: 'More than just booking: The first platform with flexible beauty subscriptions for customers, ensuring stable revenues for salons.',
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
    benefitsTitle: 'Our Advantages: The Hansefit for Beauty',
    benefitsSubtitle: 'StyFlex is more than a booking platform. We are the first subscription model that offers customers the freedom of a network and provides salons with predictable revenue.',
    forEndCustomers: 'For End Customers',
    forSalons: 'For Salons',
    customerBenefitsList: [
        { title: "One Subscription, Many Salons – Like Hansefit", text: "Enjoy access to a variety of top salons in your city with a single membership. Maximum freedom and variety." },
        { title: "Predictable Costs, Exclusive Benefits", text: "Pay a fixed monthly fee for your beauty routine and benefit from discounts on additional services and an attractive loyalty program." },
        { title: "Full Flexibility and Convenience", text: "Book your appointments easily via the app at any time. No stress, no price fluctuations – just pure relaxation." },
        { title: "Sustainability with a Good Feeling", text: "Support CO₂ compensation with our optional Green surcharge and contribute to a more sustainable beauty industry." },
    ],
    salonBenefitsList: [
        { title: "Stable Income through the Subscription Network", text: "Become part of our network and benefit from a steady stream of subscription customers who ensure stable capacity utilization and predictable revenue." },
        { title: "Long-term Customer Loyalty", text: "Build long-term customer loyalty through the attractiveness of the subscription model and turn them into loyal regulars." },
        { title: "Smart Tools for Your Growth", text: "Use our digital tools for customer data analysis, targeted marketing campaigns, and optimized revenue planning." },
        { title: "Increased Visibility and Premium Status", text: "Signal top quality with our Premium Badge, improve your ranking in the app, and attract more high-value bookings." },
    ],

    // Dashboard Preview
    dashboardPreviewTitle: "Everything at a glance with your Salon Cockpit",
    dashboardPreviewSubtitle: "Manage your salon more easily than ever before. Our software gives you deep insights into your success and automates your everyday life.",
    dashboardOverview: "Overview",
    dashboardOrders: "Bookings",
    dashboardInventory: "Products",
    dashboardMessages: "Messages",
    dashboardRevenue: "REVENUE",
    dashboardOrdersCount: "BOOKINGS",
    dashboardAvgValue: "AVG. VALUE",
    dashboardInquiries: "INQUIRIES",

    // Customer Dashboard Preview
    customerPreviewTitle: "Your Personal Beauty Cockpit",
    customerPreviewSubtitle: "Verwalte deine Abos, buche Termine in Sekunden und zeige deinen digitalen Ausweis direkt in der App vor.",
    customerDashboardBookings: "MY BOOKINGS",
    customerDashboardPoints: "LOYALTY POINTS",
    customerDashboardRemaining: "REMAINING",
    customerDashboardNext: "NEXT VISIT",
    customerDashboardMembership: "Membership",
    customerDashboardAccount: "Account",

    // Platform Section
    platformTitle: 'One Platform for Everyone',
    platformSubtitle: 'We are the first to combine a flexible subscription model for salon visits with state-of-the-art technology.',
    platforms: [
      {
        title: "Salon",
        description: "For hair salons that want to reach more customers.",
        imgSrc: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxCZWF1dHklMjBzYWxvbnN8ZW58MHx8fHwxNzY0MzMyMjc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        hint: "salon interior",
        href: "/for-salons"
      },
      {
        title: "Barber",
        description: "For barbershops looking for modern booking solutions.",
        imgSrc: "https://images.unsplash.com/photo-1536520002442-39764a41e987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxCYXJiZXJ8ZW58MHx8fHwxNzY0MzMzMDI0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        hint: "barber shop",
        href: "/for-barbers"
      },
      {
        title: "Customers",
        description: "For customers who want to book appointments easily and quickly.",
        imgSrc: "https://images.unsplash.com/photo-1647140655214-e4a2d914971f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxCYXJiZXJzaG9wJTIwfGVufDB8fHx8MTc2NDMzMjQ0OXww&ixlib=rb-4.1.0&q=80&w=1080",
        hint: "customer smiling",
        href: "/for-customers"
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
    managementSubtitle: "We replace the old model of spontaneous visits with plannable, subscription-based services for customers that provide a secure revenue stream for salons.",
    bookings: 'Bookings',
    bookingsText: 'Manage appointments easily and efficiently.',
    customers: 'Customers',
    customersText: 'Keep an overview of your customer base.',
    revenue: 'Revenue',
    revenueText: 'Increase your revenue with our tools.',

    // Subscriptions Section
    subscriptionsTitle: 'Compare Our Customer Subscriptions',
    subscriptionsSubtitle: 'As a customer, choose the perfect subscription for your needs.',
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
    viewSubscriptions: 'View Subscriptions',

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
    withStyflexBasicYearly: 'with StyFlex Basic (yearly)',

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
    proCardText: 'Luxuriös und exklusiv.',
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
        answer: "StyFlex is the first platform to offer a flexible subscription model for beauty services. This ensures predictable revenue for salons and fair prices for customers—a win-win situation that sets us apart from mere booking portals."
      },
      {
        question: "How does StyFlex help my salon grow?",
        answer: "Through our customer subscription model, you gain loyal, recurring customers and ensure stable utilization. Additionally, you increase your visibility with our Premium Badge program and use our marketing tools to maximize your revenue."
      },
      {
        question: "Are there any hidden costs?",
        answer: "No, StyFlex is transparent. All fees are clearly communicated, and there are no hidden costs."
      },
      {
        question: "How do salons get money from the customer subscription plans?",
        answer: "Salons receive a majority of the revenue: For subscription bookings in their salon, a share of 85-95% (depending on the badge status) goes directly to them. They also earn from upselling (additional services like coloring or styling) and through the Premium Badge (€49.99 fee for higher commissions and visibility)."
      },
      {
        question: "How does Styflex generate income?",
        answer: "Styflex earns through: Subscription fees from customers, a small commission share (5–15%) on bookings in salons, badge fees from salons, NFC card sales, and commissions on exclusive VIP services."
      },
    ],

    // Contact Section
    contactUs: 'Contact Us',
    contactSubtitle: 'Do you have questions or want to learn more about StyFlex? We are here to help you!',
    contactDetails: 'Contact Details',
    phone: 'Phone',
    address: 'Address',
    sendMessage: 'Send us a message',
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
    ourMissionTitle: "Our Mission: Revolutionizing the Beauty Industry with Customer Subscriptions",
    ourMissionText: "Our core function is an innovative, multi-tiered subscription model for regular beauty services aimed at end customers. We offer predictable, discounted rates for customers while ensuring salons have a stable, recurring revenue stream—a win-win situation that goes far beyond simple appointment booking.",
    whatMakesUsUniqueTitle: "What Makes Us Unique: The First True Subscription Model for Customers",
    whatMakesUsUniqueText: "While classic platforms only broker appointments, we are the first to establish a true subscription model for the beauty industry, similar to Netflix or Spotify. This creates long-term customer loyalty for salons by providing customers with unbeatable value. Paired with smart digital tools for salons and green options, we are redefining the market.",
    ourInnovationTitle: "Our Innovation: Technology Meets Recurring Revenue",
    ourInnovationText: "Our innovation lies in combining the subscription model with modern technology like NFC/Wallet integration for seamless check-ins. While customers benefit from stable prices, salons grow through predictable revenue and data-driven analytics. This is the future—technologically advanced and economically sustainable.",
    howWeChangeTheIndustryTitle: "How We Are Changing the Industry: From Single Appointments to Partnerships",
    howWeChangeTheIndustryText: "We are fundamentally transforming the business model: away from unpredictable single appointments towards plannable, subscription-based customer relationships. We reduce idle time, foster loyalty, and digitize the sector, leading to more efficiency, stable revenue, and genuine satisfaction on both sides.",

    // Herrenhaarschnitte Page
    mensHaircutTitle: "Typical Price Ranges for Men's Haircuts",
    mensHaircutSubtitle: "An overview of common prices and what influences them.",
    priceRangesTitle: "Price Ranges",
    influencingFactorsTitle: "Factors That Influence the Price",
    mensHaircutPrices: [
        { name: "Simple Sample Cut", price: "from approx. €15" },
        { name: "Dry Cut", price: "from approx. €21-24" },
        { name: "Wash, Cut, Dry/Style", price: "approx. €24-40" },
        { name: "Haircut including Beard Shave", price: "from approx. €35-65" },
        { name: "Complete Package (Haircut, Beard Shave, Styling)", price: "approx. €65" },
    ],
    factorSalonType: "Type of Salon",
    factorSalonTypeDesc: "Budget providers, barbershops, or high-end salons",
    factorServiceType: "Type of Service",
    factorServiceTypeDesc: "Simple cut vs. elaborate hairstyles or color services",
    factorDuration: "Duration",
    factorDurationDesc: "Complex cuts or additional services like beard shaving or head massage",
    factorRegion: "Regional Differences",
    factorRegionDesc: "Prices can vary depending on the city or region",
    styflexAdvantageTitle: "The StyFlex Advantage",
    styflexAdvantageText: "Instead of paying for each haircut individually, our subscriptions give you an unbeatable price per visit.",
    styflexAdvantageConclusion: "That's the freedom and savings of the 'Hansefit for Beauty' model. One price, many possibilities.",

    // Damenfrisuren Page
    womensHaircutTitle: "Typical Price Ranges for Women's Haircuts",
    womensHaircutSubtitle: "An overview of common prices for various services and what influences them.",
    womensHaircutPrices: [
        { name: "Wash, Cut, Blow-dry", price: "€45 - €65" },
        { name: "Wash and Blow-dry (no cut)", price: "€21 - €33" },
        { name: "Coloring (roots)", price: "from €40" },
        { name: "Coloring (full)", price: "from €45 (short) / €70+ (long)" },
        { name: "Highlights (Foils/Painting/Balayage)", price: "€25 - €90+" },
        { name: "Perm", price: "€80 - €180" },
        { name: "Updos", price: "€45 - €100+" },
    ],
    factorHairLength: "Hair Length",
    factorHairLengthDesc: "Longer hair requires more time, materials, and color.",
    factorComplexity: "Duration and Complexity",
    factorComplexityDesc: "Complex techniques or color changes are more expensive.",
    factorProductQuality: "Quality of Products",
    factorProductQualityDesc: "Salons using high-quality brand products may have higher prices.",
    factorLocation: "Salon Location",
    factorLocationDesc: "Prices are often higher in larger cities.",
    factorStylistExperience: "Stylist's Experience",
    factorStylistExperienceDesc: "Experienced stylists may charge higher prices.",
    womensStyflexAdvantageText: "Forget fluctuating prices. With a StyFlex subscription, even complex treatments like balayage or full color changes become plannable and affordable.",
    womensStyflexAdvantageConclusion: "Enjoy top services at a fraction of the usual cost. That's the 'Hansefit for Beauty' advantage: premium services, smartly budgeted.",
  },
};

export type TranslationKey = keyof typeof translations.de;
