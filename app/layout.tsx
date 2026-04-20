import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { StructuredData } from "@/components/seo/structured-data";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RevealObserver } from "@/components/reveal-observer";
import {
  absoluteUrl,
  getOrganizationSchema,
  getWebsiteSchema,
  siteUrl,
} from "@/lib/seo";
import {
  associationName,
  associationShortName,
  navigation,
  siteDescription,
} from "@/lib/site-content";
import "./globals.css";

const fontBody = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  // Load only the weights actually used — reduces font payload
  weight: ["300", "400", "500", "600"],
});

const fontDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: associationName,
    template: "%s | TAAG",
  },
  description: siteDescription,
  applicationName: associationShortName,
  category: "association",
  keywords: [
    "TAAG",
    "Travel Agencies Association Gujranwala",
    "Gujranwala trade association",
    "travel agencies Pakistan",
    "member services",
    "travel industry association",
  ],
  authors: [{ name: associationName }],
  creator: associationName,
  publisher: associationName,
  // Prevent auto-linking of phone/address/email strings in mobile browsers
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  openGraph: {
    title: associationName,
    description: siteDescription,
    url: "/",
    locale: "en_PK",
    siteName: associationShortName,
    type: "website",
    images: [
      {
        url: absoluteUrl("/brand/taag-logo.webp"),
        width: 1200,
        height: 630,
        alt: `${associationName} official website identity`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: associationName,
    description: siteDescription,
    images: [absoluteUrl("/brand/taag-logo.webp")],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-icon-180x180.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#0d4c91",
  // Prevent text scaling on orientation change in iOS Safari
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fontBody.variable} ${fontDisplay.variable} h-full scroll-smooth antialiased`}
    >
      <body className="font-body min-h-full bg-white text-slate-900">
        {/* Skip link — visible only on focus, critical for keyboard/screen-reader users */}
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>
        <StructuredData data={[getOrganizationSchema(), getWebsiteSchema()]} />

        <div className="flex min-h-full flex-col">
          <RevealObserver />
          <Header navigation={navigation} />
          <div className="flex-1">
            {children}
          </div>
          <Footer navigation={navigation} />
        </div>
      </body>
    </html>
  );
}
