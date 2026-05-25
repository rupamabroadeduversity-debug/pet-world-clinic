import "./globals.css";
import { Instrument_Sans, Inter } from "next/font/google";

const officialLogoUrl =
  "https://lh3.googleusercontent.com/-Y2CrGHobZ64/AAAAAAAAAAI/AAAAAAAAAAA/qP0019RDeWU/s44-p-k-no-ns-nd/photo.jpg";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

export const metadata = {
  title: "Pet World Clinic | Independent Concept by PanTech",
  description:
    "Independent concept website for Pet World Clinic in Bansdroni, Kolkata, built around publicly visible booking, contact, and care information.",
  icons: {
    icon: "/images/pet-world-logo.jpg",
    shortcut: "/images/pet-world-logo.jpg",
    apple: "/images/pet-world-logo.jpg",
  },
  keywords: [
    "Pet World Clinic",
    "pet clinic Kolkata",
    "veterinary clinic Bansdroni",
    "pet consultation Kolkata",
    "pet grooming Bansdroni",
    "PanTech concept website",
  ],
  openGraph: {
    title: "Pet World Clinic | Independent Concept by PanTech",
    description:
      "A modern concept website for a Kolkata pet clinic with direct call, WhatsApp, booking, and directions pathways.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: officialLogoUrl,
        alt: "Pet World Clinic logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet World Clinic | Independent Concept by PanTech",
    description:
      "Independent concept website for Pet World Clinic in Bansdroni, Kolkata.",
    images: [officialLogoUrl],
  },
};

export const viewport = {
  themeColor: "#216272",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${instrumentSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
