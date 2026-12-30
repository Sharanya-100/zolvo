import { ClerkProvider } from "@clerk/nextjs";
import { shadcn } from "@clerk/ui/themes";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const googleSans = localFont({
  src: [
    {
      path: "./fonts/GoogleSans-VariableFont_GRAD,opsz,wght.ttf",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/GoogleSans-Italic-VariableFont_GRAD,opsz,wght.ttf",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-google-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Zolvo — Simple Indian Payroll",
    template: "%s · Zolvo",
  },
  description:
    "Run Indian payroll with automatic PF, ESI, PT, and tax calculations. Export bank and portal files for free.",
  keywords: [
    "Indian payroll software",
    "Zoho Payroll alternative",
    "EPF calculator India",
    "Form 130 payroll",
    "free payroll India",
    "Zolvo Payroll",
  ],
  icons: {
    icon: [
      { url: "/brand/zolvo-favicon.png", sizes: "64x64", type: "image/png" },
      { url: "/brand/zolvo-favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/brand/zolvo-app-icon.png",
  },
  openGraph: {
    title: "Zolvo — Simple Indian Payroll",
    description: "Automatic salaries, PF, ESI, PT, and tax with free portal exports.",
    type: "website",
    locale: "en_IN",
    siteName: "Zolvo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zolvo — Simple Indian Payroll",
    description: "Indian payroll without guesswork. Billing, GST, and Inventory next.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Zolvo Payroll",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Docker",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  description: "Free, self-hosted Indian payroll with PF, ESI, PT, and income tax support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={googleSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-[#0A0A0A] antialiased">
        <ClerkProvider
          signInUrl="/login"
          signUpUrl="/signup"
          signInFallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/dashboard"
          appearance={{
            theme: shadcn,
            variables: {
              colorPrimary: "#3ECF8E",
              colorPrimaryForeground: "#0A0A0A",
              colorBackground: "#FFFFFF",
              colorForeground: "#0A0A0A",
              colorMutedForeground: "#52525B",
              colorInput: "#FFFFFF",
              colorInputForeground: "#0A0A0A",
              colorBorder: "rgba(10, 10, 10, 0.14)",
              fontFamily: "var(--font-google-sans), system-ui, sans-serif",
              borderRadius: "0.75rem",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
