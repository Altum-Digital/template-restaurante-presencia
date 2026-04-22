/**
 * Configuración del sitio — Restaurante EXPRESS ($3,500).
 * One-pager con menú destacado, reservas, galería y testimonios.
 */

export type MenuItem = {
  name: string;
  description: string;
  price: string;         // "$180"
  tags?: ("vegetariano" | "vegano" | "sin-gluten" | "picante" | "nuevo" | "popular")[];
  imageUrl?: string;
};

export type MenuCategory = {
  title: string;
  icon: string;          // ver components/Icon.tsx
  items: MenuItem[];
};

export type WhyUsItem = {
  title: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  source?: string;       // "Google" | "TripAdvisor" | etc.
};

export type BusinessHours = {
  label: string;
  hours: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export type Chef = {
  name: string;
  title: string;         // "Chef Ejecutivo"
  bio: string;
  photoUrl: string;
};

export type SiteConfig = {
  business: {
    name: string;
    tagline: string;
    shortDescription: string;
    logoUrl?: string;
    yearsExperience?: number;
    cuisineType: string;           // "Yucateca contemporánea"
    priceRange: string;            // "$$" | "$$$"
  };
  legal: {
    companyLegalName: string;
    rfc?: string;
    privacyContactEmail: string;
  };
  theme: {
    brand: string;
    brandDark: string;
    brandLight: string;
    accent: string;
  };
  contact: {
    whatsapp: string;
    whatsappDisplay: string;
    phone: string;
    email: string;
    address: string;
    googleMapsEmbed: string;
    googleMapsLink: string;
    opentableUrl?: string;
  };
  philosophy?: {
    eyebrow: string;       // "Un"
    title: string;         // "Estado de Ánimo"
    body: string;          // párrafo principal
    imageUrl: string;      // imagen lateral
    ctaLabel: string;      // "Reserva tu Mesa"
  };
  hours: BusinessHours[];
  menu: MenuCategory[];
  whyUs: WhyUsItem[];
  chef?: Chef;
  gallery: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: Stat[];
  reservations: {
    enabled: boolean;
    minGuests: number;
    maxGuests: number;
    advanceHours: number;           // ej. 2 (avisar con 2 hrs de anticipación)
    policyText: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
  };
};

export const siteConfig: SiteConfig = {
  business: {
    name: "La Chaya Maya",
    tagline: "Sabores auténticos de Yucatán",
    shortDescription:
      "Cocina yucateca tradicional en el corazón de Mérida. Recetas de generaciones, ingredientes locales y un ambiente que abraza.",
    yearsExperience: 15,
    cuisineType: "Yucateca contemporánea",
    priceRange: "$$",
  },
  legal: {
    companyLegalName: "La Chaya Maya S.A. de C.V.",
    rfc: "CHM000000XX0",
    privacyContactEmail: "privacidad@lachayamaya.mx",
  },
  theme: {
    brand: "#7c2d12",        // marrón cálido / bordeaux
    brandDark: "#431407",
    brandLight: "#9a3412",
    accent: "#f59e0b",       // ámbar / dorado
  },
  contact: {
    whatsapp: "529991894671",
    whatsappDisplay: "+52 999 189 4671",
    phone: "999 189 4671",
    email: "reservas@lachayamaya.mx",
    address: "Calle 55 #510 x 60 y 62, Centro, Mérida, Yucatán",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3727.2!2d-89.616!3d20.967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDU4JzAxLjIiTiA4OcKwMzYnNTcuNiJX!5e0!3m2!1ses!2smx!4v1700000000000",
    googleMapsLink: "https://maps.google.com/?q=Merida+Yucatan",
    opentableUrl: "https://www.opentable.com.mx/r/la-chaya-maya-merida",
  },
  philosophy: {
    eyebrow: "Un",
    title: "Estado de Ánimo",
    body: "Nuestra filosofía de servicio al cliente, en un ambiente de arquitectura tradicional enmarcada por los patios y palmas de una hacienda del siglo XIX, nos ha inspirado desde 2010 a la fecha, en que hemos recibido a más de 45,000 comensales, con recetas clásicas y novedosas de la alta cocina yucateca.",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
    ctaLabel: "Reserva tu Mesa",
  },
  hours: [
    { label: "Lun - Jue", hours: "1:00 PM – 11:00 PM" },
    { label: "Vie - Sáb", hours: "1:00 PM – 12:00 AM" },
    { label: "Domingo", hours: "1:00 PM – 10:00 PM" },
  ],
  menu: [
    {
      title: "Entradas",
      icon: "bowl",
      items: [
        { name: "Sopa de lima", description: "Caldo de pollo con lima, tortilla crujiente y pimiento.", price: "$120", tags: ["popular"] },
        { name: "Panuchos de cochinita", description: "Tortilla rellena de frijol, cochinita pibil y cebolla morada.", price: "$145", tags: ["popular"] },
        { name: "Queso relleno", description: "Edam relleno de picadillo, bañado en salsa blanca y kol.", price: "$210" },
        { name: "Salbutes de pavo", description: "Tortilla inflada con pavo al pibil, lechuga y aguacate.", price: "$130" },
      ],
    },
    {
      title: "Platos principales",
      icon: "plate",
      items: [
        { name: "Cochinita pibil", description: "Cerdo marinado en recado rojo, cocinado en horno de tierra. Acompañado de frijol, arroz y cebolla curada.", price: "$280", tags: ["popular"] },
        { name: "Pollo pibil", description: "Pollo marinado en achiote envuelto en hoja de plátano.", price: "$240" },
        { name: "Pescado tikin xic", description: "Filete marinado en achiote y naranja agria, asado.", price: "$320" },
        { name: "Relleno negro", description: "Pavo en salsa de chiles tatemados y especias.", price: "$295" },
        { name: "Papadzules", description: "Tortillas rellenas de huevo, bañadas en salsa de pepita.", price: "$195", tags: ["vegetariano"] },
      ],
    },
    {
      title: "Postres",
      icon: "cake",
      items: [
        { name: "Marquesita dulce", description: "Crepa crujiente con queso de bola y cajeta.", price: "$95", tags: ["popular"] },
        { name: "Caballero pobre", description: "Pan francés bañado en almíbar de miel yucateca.", price: "$110" },
        { name: "Flan de coco", description: "Flan casero con coco rallado y caramelo natural.", price: "$95" },
      ],
    },
    {
      title: "Bebidas",
      icon: "glass",
      items: [
        { name: "Agua de chaya con piña", description: "Refrescante y muy yucateca. Sin azúcar añadida.", price: "$60", tags: ["popular"] },
        { name: "Horchata de arroz", description: "Tradicional, espolvoreada con canela.", price: "$60" },
        { name: "Xtabentún", description: "Licor de anís y miel, servido helado. Trago yucateco por excelencia.", price: "$130" },
        { name: "Cerveza artesanal yucateca", description: "Selección de cervecerías locales. Pregunta por disponibilidad.", price: "$95" },
      ],
    },
  ],
  whyUs: [
    {
      title: "Recetas de generaciones",
      description: "Nuestros platillos siguen las recetas originales de Doña Marta, abuela fundadora del restaurante.",
      icon: "heart",
    },
    {
      title: "Ingredientes locales",
      description: "Trabajamos con productores yucatecos: miel, cítricos, chaya, chile habanero y cochino de Valladolid.",
      icon: "leaf",
    },
    {
      title: "Ambiente auténtico",
      description: "Hacienda restaurada del siglo XIX con patio interior, palmas y música tradicional en vivo los fines de semana.",
      icon: "star",
    },
    {
      title: "Premiados",
      description: "Reconocimiento de la Guía México Gastronómico 2024 y mención en TripAdvisor Travelers' Choice.",
      icon: "award",
    },
  ],
  chef: {
    name: "Ana Sánchez",
    title: "Chef Ejecutiva",
    bio: "Nacida y criada en Mérida, Ana estudió en el Centro Culinario Ambrosía y se especializó en cocina regional yucateca bajo la tutela de Roberto Solís. Lleva el timón de la cocina desde 2018.",
    photoUrl: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80",
  },
  gallery: [
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    "https://images.unsplash.com/photo-1574484184081-afea8a62f9c6?w=800",
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
    "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=800",
  ],
  testimonials: [
    { name: "María González", text: "La cochinita es la mejor que he probado fuera de casa de mi abuela. El ambiente es mágico.", rating: 5, source: "Google" },
    { name: "Roberto Salazar", text: "Visita obligada en Mérida. La atención es impecable y los precios justos para la calidad.", rating: 5, source: "TripAdvisor" },
    { name: "Lucía Ramírez", text: "Fui con mi familia de EUA y todos quedaron encantados. La sopa de lima vale el viaje.", rating: 5, source: "Google" },
  ],
  stats: [
    { label: "Años de tradición", value: 15, suffix: "+" },
    { label: "Comensales felices", value: 45000, suffix: "+" },
    { label: "Platillos en carta", value: 42, suffix: "" },
  ],
  reservations: {
    enabled: true,
    minGuests: 1,
    maxGuests: 20,
    advanceHours: 2,
    policyText:
      "Las reservas se confirman por WhatsApp. Para grupos de +8 personas y eventos privados llámanos directo para ofrecerte el mejor salón.",
  },
  faqs: [
    {
      question: "¿Necesito reservar?",
      answer:
        "Recomendado viernes, sábado y domingo. Puedes reservar por WhatsApp. Para grupos mayores a 8 personas siempre es necesario reservar.",
    },
    {
      question: "¿Tienen opciones vegetarianas o veganas?",
      answer:
        "Sí. Marcamos claramente en el menú los platillos vegetarianos y veganos. Avísanos al reservar si tienes alergias o dietas especiales.",
    },
    {
      question: "¿Aceptan tarjeta?",
      answer:
        "Aceptamos Visa, Mastercard y American Express. También efectivo y transferencia. No manejamos propinas en la cuenta; van directo al mesero.",
    },
    {
      question: "¿Hay estacionamiento?",
      answer:
        "Contamos con valet parking gratuito a partir de las 7 PM. Durante el día hay estacionamiento público a una cuadra.",
    },
    {
      question: "¿Se puede privatizar el restaurante para eventos?",
      answer:
        "Sí, manejamos eventos privados, bodas íntimas y cenas corporativas. Escríbenos por WhatsApp con fecha y número de invitados para cotizarte.",
    },
    {
      question: "¿Los niños son bienvenidos?",
      answer:
        "Por supuesto. Tenemos menú infantil y sillas para bebé disponibles al pedirlas.",
    },
  ],
  social: {
    facebook: "https://facebook.com/lachayamaya",
    instagram: "https://instagram.com/lachayamaya",
  },
};
