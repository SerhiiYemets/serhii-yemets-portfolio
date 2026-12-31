import { useTranslations } from "next-intl";

import Reveal from "@/components/ui/Reveal";
import SkillMatrix from "@/components/sections/SkillMatrix";
import styles from "./TechStack.module.css";

export default function TechStack() {
    const t = useTranslations("techStack");

    return (
        <section className={styles.section} id="tech-stack">
            <div className={styles.container}>
                <Reveal className={styles.header}>
                    <p className={styles.subtitle}>{t("subtitle")}</p>

                    <h2 className={styles.title}>{t("title")}</h2>

                    <p className={styles.description}>{t("description")}</p>
                </Reveal>

                <SkillMatrix />
            </div>
        </section>
    );
}
