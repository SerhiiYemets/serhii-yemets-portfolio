import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";

import { ensureLocale } from "@/i18n/locale";
import { Link } from "@/i18n/navigation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./not-found.module.css";

interface NotFoundMetadataProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({
    params,
}: NotFoundMetadataProps): Promise<Metadata> {
    const locale = ensureLocale((await params).locale);
    const t = await getTranslations({ locale, namespace: "errors.notFound" });

    return { title: t("title") };
}

export default async function NotFound() {
    const t = await getTranslations("errors.notFound");

    return (
        <section className={styles.section}>
            <Container>
                <p className={styles.code}>{t("code")}</p>

                <SectionHeader
                    title={t("title")}
                    description={t("description")}
                    layout="column"
                    headingLevel="h1"
                >
                    <Button as={Link} variant="primary" href="/" className={styles.button}>
                        <ArrowLeft size={18} />
                        {t("backHome")}
                    </Button>
                </SectionHeader>
            </Container>
        </section>
    );
}
