import "./globals.css";
import { Poppins, Playfair_Display } from "next/font/google";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import CookieBanner from "@/components/CookieBanner";
import StyledJsxRegistry from "@/components/StyledJsxRegistry";

// ============================================================
// FUENTES — servidas desde el CDN de Vercel (sin petición a Google)
// Variable CSS inyectada en <html>: var(--font-poppins) y var(--font-playfair)
// ============================================================
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

// ============================================================
// METADATA — Vincula Tu Mente · María Villalba
// ============================================================
export const metadata = {
  metadataBase: new URL("https://vinculatumente.es"),
  // Título corto y sin nombres propios: si es largo, Google enseña solo un
  // trozo y llegó a mostrar «María Villalba» (la clienta quiere imagen de centro).
  title: "Vincula Tu Mente | Psicología Sanitaria y Sexología en Alcalá de Henares",
  description: "Vincula Tu Mente: psicología sanitaria y sexología en Alcalá de Henares y online. Terapia para adultos, parejas, infancia y adolescencia: ansiedad, relaciones, trauma y apego, y sexualidad.",
  keywords: [
    "psicóloga Alcalá de Henares",
    "psicóloga general sanitaria Alcalá de Henares",
    "terapia psicológica Alcalá de Henares",
    "sexóloga Alcalá de Henares",
    "psicóloga online España",
    "sexóloga online",
    "terapia de pareja online",
    "psicología infantojuvenil",
    "trauma y apego",
    "terapia online España",
  ],
  // "./" se resuelve contra la ruta de cada página (canonical a sí misma).
  // NO poner aquí la URL de la home: todas las páginas sin canonical propio
  // la heredaban y Google las trataba como duplicados de la portada.
  alternates: {
    canonical: "./",
  },
  verification: {
    google: "tpG98MWpesP4v0TGkkXTfcNaBV2aXsC5KVbjCV8ZRDA",
  },
  openGraph: {
    title: "Vincula Tu Mente | Psicología sanitaria y terapia en Alcalá de Henares",
    description: "Un espacio seguro para comprenderte, aceptarte y vivir relaciones más sanas y conscientes. Consulta presencial en Alcalá de Henares y online en toda España.",
    url: "./",
    siteName: "Vincula Tu Mente",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/media/vinculatumenteLogo.jpg",
        width: 1600,
        height: 1600,
        alt: "Vincula Tu Mente — Psicología sanitaria y sexología",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Vincula Tu Mente | Psicología sanitaria y terapia en Alcalá de Henares",
    description: "Un espacio seguro para comprenderte, aceptarte y vivir relaciones más sanas y conscientes. Alcalá de Henares y online en toda España.",
    images: ["/media/vinculatumenteLogo.jpg"],
  },
  icons: {
    icon: "/media/FavIcon.png",
  },
};

export default function RootLayout({ children }) {
  // Datos para Google. MedicalBusiness porque "Psychologist" no existe en
  // schema.org (Google lo ignoraba). El WebSite le da el nombre del sitio
  // («Vincula Tu Mente» en vez de «vinculatumente.es» en los resultados).
  const negocio = {
    "@type": "MedicalBusiness",
    "@id": "https://vinculatumente.es/#negocio",
    "name": "Vincula Tu Mente",
    "image": "https://vinculatumente.es/media/vinculatumenteLogo.jpg",
    "logo": "https://vinculatumente.es/media/vinculatumenteLogo.jpg",
    "url": "https://vinculatumente.es",
    "founder": {
      "@type": "Person",
      "name": "María Villalba",
      "jobTitle": "Psicóloga General Sanitaria y Sexóloga",
      "url": "https://vinculatumente.es/equipo/maria-villalba"
    },
    "telephone": "+34 604 80 72 00",
    "email": "info@vinculatumente.com",
    "priceRange": "65 € - 75 €",
    "areaServed": "ES",
    "address": {
      "@type": "PostalAddress",
      // Consulta en el centro de Grupo Personaliza (María atiende allí, no en su casa).
      "streetAddress": "Calle Carabaña, 8",
      "postalCode": "28806",
      "addressLocality": "Alcalá de Henares",
      "addressRegion": "Madrid",
      "addressCountry": "ES"
    },
    "hasMap": "https://www.google.com/maps/search/?api=1&query=Calle+Carabana+8%2C+28806+Alcal%C3%A1+de+Henares",
    "knowsAbout": [
      "Psicología", "Sexología", "Terapia de pareja",
      "Relaciones y vínculos", "Psicología infantojuvenil", "Trauma y apego", "EMDR"
    ],
    "availableLanguage": "es",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "15:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Wednesday",
        "opens": "09:00",
        "closes": "21:00"
      }
    ]
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://vinculatumente.es/#web",
        "name": "Vincula Tu Mente",
        "alternateName": "vinculatumente.es",
        "url": "https://vinculatumente.es/",
        "inLanguage": "es-ES",
        "publisher": { "@id": "https://vinculatumente.es/#negocio" }
      },
      negocio,
    ],
  };

  return (
    <html lang="es" className={`${poppins.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <StyledJsxRegistry>
          <ScrollReveal />
          {children}
          <WhatsAppButton />
          <ScrollToTop />
          <CookieBanner />
        </StyledJsxRegistry>
      </body>
    </html>
  );
}
