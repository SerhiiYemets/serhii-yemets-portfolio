import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { ensureLocale } from "@/i18n/locale";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../globals.css";

import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({
    subsets: ["latin", "latin-ext", "cyrillic"],
    display: "swap",
    variable: "--font-inter",
});

export const viewport: Viewport = {
    themeColor: "#0b0f19",
};

interface LocaleLayoutProps {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const locale = ensureLocale((await params).locale);
    const t = await getTranslations({ locale, namespace: "metadata" });

    return {
        metadataBase: new URL("https://serhiiyemets.com"),
        title: {
            default: t("home.title"),
            template: t("titleTemplate"),
        },
        keywords: [
            "Serhii Yemets",
            "Full-Stack Developer",
            "JavaScript Developer",
            "React Developer",
            "Next.js Developer",
            "Node.js Developer",
            "TypeScript",
            "Web Developer Portfolio",
        ],
        authors: [{ name: "Serhii Yemets" }],
        creator: "Serhii Yemets",
    };
}

export default async function LocaleLayout({
    children,
    params,
}: LocaleLayoutProps) {
    const locale = ensureLocale((await params).locale);

    setRequestLocale(locale);

    return (
        <html lang={locale} className={inter.variable}>
            <body>
                <NextIntlClientProvider>
                    <Header />
                    <main id="main-content" tabIndex={-1}>
                        {children}
                    </main>
                    <Footer />
                </NextIntlClientProvider>

                <GoogleAnalytics gaId="G-M89V1BCGE6" />
            </body>
        </html>
    );
}
