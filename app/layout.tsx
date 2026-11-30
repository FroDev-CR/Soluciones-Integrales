import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./work-showcase.css";
import { contact, phoneLink, socialLinks } from "./data/contact";
import { services } from "./data/services";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(contact.siteUrl),
  title: "Soluciones Integrales | Gas, agua y construcción en Costa Rica",
  description:
    "Instalación de gas LP, tanques y bombas de agua, fontanería, destape de tuberías, jardinería, soldadura y obra gris en Costa Rica. Un solo equipo, cotización clara.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Soluciones Integrales",
    description: "Un solo equipo. Todo resuelto.",
    url: contact.siteUrl,
    siteName: "Soluciones Integrales",
    locale: "es_CR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 675, alt: "Soluciones Integrales" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soluciones Integrales",
    description: "Un solo equipo. Todo resuelto.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

// Datos estructurados para que Google entienda que es un negocio local de servicios.
function businessJsonLd() {
  const phone = phoneLink();
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: contact.businessName,
    url: contact.siteUrl,
    logo: `${contact.siteUrl}/logo.png`,
    image: `${contact.siteUrl}/og.jpg`,
    description: "Gas LP, agua y bombeo, fontanería, jardinería, estructuras metálicas y obra en Costa Rica.",
    address: { "@type": "PostalAddress", addressCountry: "CR" },
    areaServed: contact.zones.length > 0
      ? contact.zones.map((zone) => ({ "@type": "AdministrativeArea", name: zone }))
      : { "@type": "Country", name: "Costa Rica" },
    ...(phone ? { telephone: phone.replace("tel:", "") } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(socialLinks().length > 0 ? { sameAs: socialLinks().map((social) => social.url) } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title, description: service.description },
      })),
    },
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// Meta Pixel: solo se carga si hay un ID configurado en app/data/contact.ts.
function metaPixelScript(pixelId: string) {
  const id = JSON.stringify(pixelId);
  return `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${id});fbq('track','PageView');`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: businessJsonLd() }} />
        {contact.metaPixelId && (
          <>
            <script dangerouslySetInnerHTML={{ __html: metaPixelScript(contact.metaPixelId) }} />
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img height="1" width="1" style={{ display: "none" }} alt=""
                src={`https://www.facebook.com/tr?id=${encodeURIComponent(contact.metaPixelId)}&ev=PageView&noscript=1`} />
            </noscript>
          </>
        )}
      </body>
    </html>
  );
}
