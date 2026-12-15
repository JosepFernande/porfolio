import "../globals.css";
import { Host_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localizedMetadata, SITE_URL } from "@/i18n/metadata";
import type { Locale } from "@/i18n/config";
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

type LayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Layout.metadata" });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    keywords: t.raw("keywords") as string[],
    authors: [{ name: "Josep Fernández Ortega" }],
    creator: "Josep Fernández Ortega",
    publisher: "Josep Fernández Ortega",
    ...localizedMetadata("/", locale as Locale, {
      title: t("title"),
      description: t("description"),
    }),
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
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
