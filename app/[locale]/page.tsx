import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ensureLocale } from "@/i18n/locale";
import { buildPageMetadata } from "@/i18n/metadata";
import Hero from "@/components/sections/Hero";
import VideoIntroduction from "@/components/sections/VideoIntroduction";
import TechStack from "@/components/sections/TechStack";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import About from "@/components/sections/About";
import Achievements from "@/components/sections/Achievements";

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const locale = ensureLocale((await params).locale);
    const t = await getTranslations({ locale, namespace: "metadata" });

    return buildPageMetadata({
        locale,
        path: "",
        title: t("home.title"),
        description: t("home.description"),
    });
}

export default async function Home({ params }: PageProps) {
    const locale = ensureLocale((await params).locale);
    setRequestLocale(locale);

    return (
        <>
            <Hero />
            <FeaturedProjects />
            <TechStack />
            <About />
            <Achievements />
            <VideoIntroduction />
        </>
    );
}
