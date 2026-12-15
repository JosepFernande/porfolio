import "./globals.css";
import { Host_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next"

const host = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Layout.metadata");
  const locale = await getLocale();

  return {
    metadataBase: new URL("https://fernandezjosep.dev"),
    title: {
      default: t("title"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    keywords: t.raw("keywords") as string[],
    authors: [{ name: "Josep Fernández Ortega" }],
    creator: "Josep Fernández Ortega",
    publisher: "Josep Fernández Ortega",
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
      url: "https://fernandezjosep.dev",
      siteName: "Josep Fernández Ortega Portfolio",
      title: t("title"),
      description: t("description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  setRequestLocale(locale);
  const messages = await getMessages();

  // Font variables live on <html> so the :root theme tokens that reference them resolve.
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${host.variable} ${serif.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* Plain inline script, not next/script: beforeInteractive is queued
            until the JS runtime loads, so the page would paint light first.
            A parser-blocking script in <head> sets the class before <body>. */}
        <script
          id="theme-bootstrap"
          dangerouslySetInnerHTML={{
            __html: `
            (() => {
              try {
                const stored = localStorage.getItem('theme');
                const theme = stored === 'light' || stored === 'dark'
                  ? stored
                  : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                document.documentElement.classList.toggle('dark', theme === 'dark');
              } catch (_) {}
            })();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Josep Fernández Ortega",
              jobTitle: "Full Stack Developer",
              url: "https://fernandezjosep.dev",
              knowsAbout: ["Angular", "NestJS", "TypeScript", "Prisma", "PostgreSQL"],
              sameAs: [
                "https://github.com/JosepFernande",
                "https://www.linkedin.com/in/josep-fernandez",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`bg-background-light dark:bg-background-dark text-gray-900 dark:text-white font-(family-name:--font-display) transition-colors duration-300`}
      >
        <Analytics />
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
