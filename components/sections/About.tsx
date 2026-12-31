import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./About.module.css";

export default function About() {
    const t = useTranslations("about.section");

    return (
        <section className={styles.section} id="about">
            <Container className={styles.container}>
                <SectionHeader eyebrow={t("subtitle")} title={t("title")} layout="column">
                    <Button as={Link} variant="outlined" href="/about" className={styles.link}>
                        {t("moreAboutMe")}
                        <ArrowRight size={17} />
                    </Button>
                </SectionHeader>

                <Reveal className={styles.right} delay={0.1}>
                    <p>{t("p1")}</p>
                    <p>{t("p2")}</p>
                    <p>{t("p3")}</p>
                </Reveal>
            </Container>
        </section>
    );
}
