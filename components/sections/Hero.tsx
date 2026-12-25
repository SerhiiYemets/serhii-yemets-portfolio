"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { getHeroDirections } from "@/lib/techStack";
import styles from "./Hero.module.css";

const directions = getHeroDirections();

export default function Hero() {
    const prefersReducedMotion = useReducedMotion();
    const t = useTranslations("hero");

    const container: Variants = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: prefersReducedMotion ? 0 : 0.09,
                delayChildren: prefersReducedMotion ? 0 : 0.05,
            },
        },
    };

    const item: Variants = {
        hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
    };

    return (
        <section className={styles.hero}>
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.grid} aria-hidden="true" />

            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    <motion.p data-motion className={styles.badge} variants={item}>
                        <span className={styles.dot} />
                        {t("badge")}
                    </motion.p>

                    <motion.p data-motion className={styles.label} variants={item}>
                        {t("role")}
                    </motion.p>

                    <motion.h1 data-motion className={styles.title} variants={item}>
                        {t("greeting")} <span>Serhii Yemets</span>
                    </motion.h1>

                    <motion.p data-motion className={styles.description} variants={item}>
                        {t("description")}
                    </motion.p>

                    <motion.div data-motion className={styles.actions} variants={item}>
                        <a href="#projects" className={styles.primaryButton}>
                            {t("viewProjects")}
                            <ArrowDown size={18} />
                        </a>

                        <Link href="/contact" className={styles.secondaryButton}>
                            <Mail size={18} />
                            {t("contactMe")}
                        </Link>
                    </motion.div>

                    <motion.div data-motion className={styles.directions} variants={item}>
                        <p className={styles.directionsNote}>{t("skillsNote")}</p>

                        <dl className={styles.directionsList}>
                            {directions.map(({ key, skills }) => (
                                <Fragment key={key}>
                                    <dt>{key}</dt>
                                    <dd>{skills.join(", ")}</dd>
                                </Fragment>
                            ))}
                        </dl>
                    </motion.div>
                </motion.div>

                <motion.div
                    data-motion
                    className={styles.codeCard}
                    initial={
                        prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 24, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className={styles.codeHeader}>
                        <span />
                        <span />
                        <span />
                        <p className={styles.codeFile}>developer.ts</p>
                    </div>

                    <pre className={styles.code}>
                        <code>
                            {`const developer = {
  location: "${t("card.location")}",
  // ${t("skillsNote")}
`}
                            {directions.map(({ key, skills }) => (
                                <Fragment key={key}>
                                    {"  "}
                                    <span className={styles.codeDirection}>{key}</span>
                                    {": ["}
                                    {skills.map((skill, index) => (
                                        <Fragment key={skill}>
                                            {index > 0 && ", "}
                                            <span className={styles.codeSkill}>{`"${skill}"`}</span>
                                        </Fragment>
                                    ))}
                                    {"],\n"}
                                </Fragment>
                            ))}
                            {"};"}
                        </code>
                    </pre>
                </motion.div>
            </div>
        </section>
    );
}


