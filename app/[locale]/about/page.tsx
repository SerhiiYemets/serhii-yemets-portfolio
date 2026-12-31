import type { Metadata } from "next";
import { ArrowRight, MapPin, Briefcase, Sparkles } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { ensureLocale } from "@/i18n/locale";
import { buildPageMetadata } from "@/i18n/metadata";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import RuledText from "@/components/ui/RuledText";
import SectionHeader from "@/components/ui/SectionHeader";
import SkillMatrix from "@/components/sections/SkillMatrix";
import styles from "./page.module.css";

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const locale = ensureLocale((await params).locale);
    const t = await getTranslations({ locale, namespace: "metadata" });

    return buildPageMetadata({
        locale,
        path: "/about",
        title: t("about.title"),
        description: t("about.description"),
    });
}

export default async function AboutPage({ params }: PageProps) {
    const locale = ensureLocale((await params).locale);
    setRequestLocale(locale);

    return <AboutContent />;
}

function AboutContent() {
    const t = useTranslations("about.page");

    const facts = [
        { label: t("facts.location"), value: t("facts.locationValue"), Icon: MapPin },
        { label: t("facts.role"), value: t("facts.roleValue"), Icon: Briefcase },
        { label: t("facts.focus"), value: t("facts.focusValue"), Icon: Sparkles },
    ];

    return (
        <>
            <section className={styles.section}>
                <Container>
                    <SectionHeader
                        eyebrow={t("eyebrow")}
                        title={t("title")}
                        description={t("lede")}
                        headingLevel="h1"
                    />

                    <div className={styles.intro}>
                        <RuledText>
                            <p>{t("p1")}</p>
                            <p>{t("p2")}</p>
                            <p>{t("p3")}</p>
                        </RuledText>

                        <Reveal delay={0.1}>
                            <Card as="dl" variant="static">
                                {facts.map(({ label, value, Icon }) => (
                                    <div key={label} className={styles.fact}>
                                        <dt>
                                            <Icon size={18} aria-hidden="true" />
                                            {label}
                                        </dt>
                                        <dd>{value}</dd>
                                    </div>
                                ))}
                            </Card>
                        </Reveal>
                    </div>
                </Container>
            </section>

            <section className={styles.section}>
                <Container>
                    <SectionHeader title={t("skillsTitle")} />

                    <SkillMatrix />
                </Container>
            </section>

            <section className={styles.section}>
                <Container>
                    <SectionHeader
                        title={t("ctaTitle")}
                        description={t("ctaText")}
                        layout="column"
                    >
                        <Button
                            as={Link}
                            variant="primary"
                            href="/contact"
                            className={styles.ctaButton}
                        >
                            {t("ctaButton")}
                            <ArrowRight size={18} />
                        </Button>
                    </SectionHeader>
                </Container>
            </section>
        </>
    );
}
