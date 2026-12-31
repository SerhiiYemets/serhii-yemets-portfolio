import { useTranslations } from "next-intl";

import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import SkillMatrix from "@/components/sections/SkillMatrix";
import styles from "./TechStack.module.css";

export default function TechStack() {
    const t = useTranslations("techStack");

    return (
        <section className={styles.section} id="tech-stack">
            <Container>
                <SectionHeader
                    eyebrow={t("subtitle")}
                    title={t("title")}
                    description={t("description")}
                />

                <SkillMatrix />
            </Container>
        </section>
    );
}
