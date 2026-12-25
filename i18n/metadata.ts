import type { Metadata } from "next";

import { routing, type Locale } from "./routing";

const SITE_NAME = "Serhii Yemets";

const SOCIAL_IMAGE = {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Serhii Yemets Portfolio",
};

const openGraphLocales: Record<Locale, string> = {
    en: "en_US",
    cs: "cs_CZ",
    uk: "uk_UA",
};

function buildAlternates(locale: Locale, path: string) {
    const languages = Object.fromEntries(
        routing.locales.map((item) => [item, `/${item}${path}`])
    );

    return {
        canonical: `/${locale}${path}`,
        languages: {
            ...languages,
            "x-default": `/${routing.defaultLocale}${path}`,
        },
    };
}

interface PageMetadataInput {
    locale: Locale;
    path: string;
    title: string;
    description: string;
    image?: string;
}

export function buildPageMetadata({
    locale,
    path,
    title,
    description,
    image,
}: PageMetadataInput): Metadata {
    const fullTitle = path ? `${title} | ${SITE_NAME}` : title;
    const alternates = buildAlternates(locale, path);
    const images = [image ? { url: image, alt: title } : SOCIAL_IMAGE];

    return {
        title: { absolute: fullTitle },
        description,
        alternates,
        robots: { index: true, follow: true },
        openGraph: {
            type: "website",
            url: alternates.canonical,
            locale: openGraphLocales[locale],
            siteName: SITE_NAME,
            title: fullTitle,
            description,
            images,
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images,
        },
    };
}
