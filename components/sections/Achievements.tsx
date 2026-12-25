import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

import { achievements } from "@/data/achievements";
import Reveal from "@/components/ui/Reveal";
import styles from "./Achievements.module.css";

export default function Achievements() {
    const t = useTranslations("achievements");
    const tLevels = useTranslations("techStack.levels");

    return (
        <section className={styles.section} id="achievements">
            <div className={styles.container}>
                <Reveal className={styles.header}>
                    <p className={styles.subtitle}>{t("subtitle")}</p>

                    <h2 className={styles.title}>{t("title")}</h2>
                </Reveal>

                <div className={styles.grid}>
                    {achievements.map(
                        ({ key, name, figures, level, topics, certificate }, index) => (
                            <Reveal key={key} className={styles.card} delay={index * 0.08}>
                                <div className={styles.cardHeader}>
                                    <h3 className={styles.cardTitle}>{name}</h3>

                                    {level && (
                                        <p className={styles.level}>{tLevels(`${level}.name`)}</p>
                                    )}
                                </div>

                                <ul className={styles.figures}>
                                    {figures.map((figure) => (
                                        <li key={figure}>
                                            <span className={styles.value}>
                                                {t(`figures.${figure}.value`)}
                                            </span>{" "}
                                            <span className={styles.label}>
                                                {t(`figures.${figure}.label`)}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <p className={styles.details}>{t(`details.${key}`)}</p>

                                <ul className={styles.topics} aria-label={t(`topics.${key}`)}>
                                    {topics.map((topic) => (
                                        <li key={topic}>{topic}</li>
                                    ))}
                                </ul>

                                {certificate && (
                                    <a
                                        href={certificate.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${t("certificate")}: ${name} (PDF)`}
                                        className={styles.certificate}
                                    >
                                        <Image
                                            src={certificate.preview}
                                            alt=""
                                            quality={90}
                                            sizes="(max-width: 560px) 320px, 240px"
                                            className={styles.preview}
                                        />

                                        <span className={styles.link}>
                                            {t("certificate")}
                                            <ArrowUpRight size={17} aria-hidden="true" />
                                        </span>
                                    </a>
                                )}
                            </Reveal>
                        )
                    )}
                </div>
            </div>
        </section>
    );
}
