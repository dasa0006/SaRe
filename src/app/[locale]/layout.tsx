import { CookieBanner } from "@/components/layout/cookie-banner/CookieBanner";
import { ConsentProvider } from "@/components/providers/ConsentProvider";
import { generateStaticParamsForLocales, routing } from "@/i18n/routing";
import { SITE_CONFIG } from "@/lib/config/site";
import { getPageMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import "../globals.css";

export { generateStaticParamsForLocales as generateStaticParams };

// ── Types ─────────────────────────────────────────────────────────

type LocaleLayoutProps = {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
};

// ── Metadata ──────────────────────────────────────────────────────

/**
 * Default metadata for all pages under this locale segment.
 *
 * Individual pages can override this by exporting their own
 * `generateMetadata` — layout-level metadata acts as a fallback.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    path: "/",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    locales: routing.locales,
    defaultLocale: routing.defaultLocale,
  });
}

// ── Layout ────────────────────────────────────────────────────────

/**
 * Locale-scoped layout — page chrome and locale-aware providers.
 *
 * Renders the provider chain (NextIntlClientProvider → ConsentProvider),
 * SiteHeader, <main>, SiteFooter, and CookieBanner.
 *
 * Note: `ThemeProvider` lives in the root layout so it persists
 * across client-side navigations including locale switches.
 */
export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone={SITE_CONFIG.timezone}
    >
      <ConsentProvider>
        {/* <SiteHeader variant="transparent" /> */}
        <header className="fixed h-15 top-0 z-50 inset-x-0">Header</header>
        <main className="min-h-svh">{children}</main>
        {/* <SiteFooter /> */}
        <footer className="h-svh bg-primary"></footer>
        <CookieBanner />
      </ConsentProvider>
    </NextIntlClientProvider>
  );
}
