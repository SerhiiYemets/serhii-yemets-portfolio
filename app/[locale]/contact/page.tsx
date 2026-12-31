import type { Metadata } from "next";
import { Mail, ArrowUpRight, Phone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ensureLocale } from "@/i18n/locale";
import { buildPageMetadata } from "@/i18n/metadata";
import { socialLinks } from "@/data/socialLinks";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import TrackedLink from "@/components/analytics/TrackedLink";
import styles from "./page.module.css";

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const locale = ensureLocale((await params).locale);
    const t = await getTranslations({ locale, namespace: "metadata" });

    return buildPageMetadata({
        locale,
        path: "/contact",
        title: t("contact.title"),
        description: t("contact.description"),
    });
}

export default async function ContactPage({ params }: PageProps) {
    const locale = ensureLocale((await params).locale);
    setRequestLocale(locale);

    const t = await getTranslations("contact");

    const channels = [
        {
            label: t("channels.phone"),
            value: "+420 774 830 644",
            href: `tel:${socialLinks.phone}`,
            Icon: Phone,
            external: false,
            event: undefined,
        },
        {
            label: t("channels.github"),
            value: "github.com/SerhiiYemets",
            href: socialLinks.github,
            Icon: GitHubIcon,
            external: true,
            event: "github_click",
        },
        {
            label: t("channels.linkedin"),
            value: "Serhii Yemets",
            href: socialLinks.linkedin,
            Icon: LinkedInIcon,
            external: true,
            event: "linkedin_click",
        },
    ];

    return (
        <section className={styles.section}>
            <Container className={styles.container}>
                <SectionHeader
                    eyebrow={t("eyebrow")}
                    title={t("title")}
                    description={t("lede")}
                    layout="column"
                    headingLevel="h1"
                />

                <div className={styles.contacts}>
                    <Reveal delay={0.05}>
                        <Card as="div" variant="static" className={styles.emailCard}>
                            <p className={styles.emailLabel}>{t("preferEmail")}</p>
                            <TrackedLink
                                href={`mailto:${socialLinks.email}`}
                                event="email_click"
                                className={styles.emailValue}
                            >
                                {socialLinks.email}
                            </TrackedLink>

                            <Button
                                as={TrackedLink}
                                variant="primary"
                                href={`mailto:${socialLinks.email}`}
                                event="email_click"
                                className={styles.emailButton}
                            >
                                <Mail size={18} />
                                {t("sendEmail")}
                            </Button>
                        </Card>
                    </Reveal>

                    {channels.map(({ label, value, href, Icon, external, event }, index) => (
                        <Reveal key={label} delay={index * 0.08}>
                            <Card
                                as={TrackedLink}
                                variant="standard"
                                href={href}
                                event={event}
                                className={styles.channel}
                                {...(external
                                    ? { target: "_blank", rel: "noopener noreferrer" }
                                    : {})}
                            >
                                <span className={styles.channelIcon}>
                                    <Icon size={20} />
                                </span>

                                <span className={styles.channelText}>
                                    <span className={styles.channelLabel}>{label}</span>
                                    <span className={styles.channelValue}>{value}</span>
                                </span>

                                <ArrowUpRight size={18} className={styles.channelArrow} />
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
