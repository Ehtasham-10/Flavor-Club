import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flavor Club | Premium Fine Dining Restaurant in New York",
  description:
    "Experience extraordinary dining at Flavor Club — New York's award-winning fine dining restaurant. Michelin-inspired cuisine, premium cocktails, and impeccable service. Reserve your table today.",
  keywords: [
    "fine dining New York",
    "luxury restaurant NYC",
    "Flavor Club restaurant",
    "Michelin star restaurant",
    "upscale dining Manhattan",
    "gourmet restaurant reservation",
  ],
  authors: [{ name: "Flavor Club" }],
  openGraph: {
    title: "Flavor Club | Premium Fine Dining Restaurant",
    description:
      "An extraordinary dining experience in the heart of New York. Award-winning cuisine, curated wine list, and unforgettable ambiance.",
    url: "https://flavorclub.com",
    siteName: "Flavor Club",
    images: [
      {
        url: "https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        width: 1200,
        height: 627,
        alt: "Flavor Club Fine Dining Restaurant",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flavor Club | Premium Fine Dining Restaurant",
    description:
      "An extraordinary dining experience in the heart of New York. Reserve your table today.",
    images: [
      "https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Flavor Club",
  image:
    "https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  url: "https://flavorclub.com",
  telephone: "+15551234567",
  email: "hello@flavorclub.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Gourmet Boulevard",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10001",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.7128,
    longitude: -74.006,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "11:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "11:00",
      closes: "01:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "12:00",
      closes: "22:00",
    },
  ],
  servesCuisine: ["American", "French", "Italian", "Contemporary"],
  priceRange: "$$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2400",
    bestRating: "5",
    worstRating: "1",
  },
  hasMenu: "https://flavorclub.com/#menu",
  acceptsReservations: "True",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private Dining", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wheelchair Accessible", value: true },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#121212" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className="bg-[#121212] text-[#F8F5F0] antialiased">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "transparent",
              boxShadow: "none",
              padding: 0,
            },
          }}
        />
      </body>
    </html>
  );
}
