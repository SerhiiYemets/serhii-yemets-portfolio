import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";

import { ensureLocale } from "@/i18n/locale";
import { Link } from "@/i18n/navigation";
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
        <div className={styles.page}>
            <div className={styles.container}>
                <p className={styles.code}>{t("code")}</p>
                <h1 className={styles.title}>{t("title")}</h1>
                <p className={styles.description}>{t("description")}</p>

                <Link href="/" className={styles.button}>
                    <ArrowLeft size={18} />
                    {t("backHome")}
                </Link>
            </div>
        </div>
    );
}
