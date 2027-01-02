import { Fragment } from "react";
import NextLink from "next/link";
import { ArrowDown, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { getHeroDirections } from "@/lib/techStack";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import styles from "./Hero.module.css";

const directions = getHeroDirections();

export default function Hero() {
    const t = useTranslations("hero");

    return (
        <section className={styles.hero}>
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.grid} aria-hidden="true" />

            <Container className={styles.container}>
                <div className={styles.content}>
                    <p className={styles.badge}>
                        <span className={styles.dot} />
                        {t("badge")}
                    </p>

                    <h1 className={styles.title}>
                        {t("greeting")} <span>Serhii Yemets</span>
                    </h1>

                    <p className={styles.role}>{t("role")}</p>

                    <p className={styles.description}>{t("description")}</p>

                    <div className={styles.actions}>
                        <Button as={NextLink} variant="primary" href="#projects">
                            {t("viewProjects")}
                            <ArrowDown size={18} />
                        </Button>

                        <Button as={Link} variant="outlined" href="/contact">
                            <Mail size={18} />
                            {t("contactMe")}
                        </Button>
                    </div>

                    <div className={styles.directions}>
                        <p className={styles.directionsNote}>{t("skillsNote")}</p>

                        <dl className={styles.directionsList}>
                            {directions.map(({ key, skills }) => (
                                <div key={key} className={styles.direction}>
                                    <dt>{key}</dt>
                                    <dd>
                                        {skills.map((skill, index) => (
                                            <Fragment key={skill}>
                                                {index > 0 && ", "}
                                                <span>{skill}</span>
                                            </Fragment>
                                        ))}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <div className={styles.codeCard}>
                    <div className={styles.codeHeader}>
                        <div className={styles.windowDots} aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </div>
                        <p className={styles.codeFile}>developer.ts</p>
                    </div>

                    <pre className={styles.code}>
                        <code>
                            <span className={styles.line}>
                                <span className={styles.codeKeyword}>const</span>{" "}
                                <span className={styles.codeName}>developer</span>
                                {" = {"}
                            </span>
                            <span className={styles.line}>
                                {"  "}
                                <span className={styles.codeKey}>location</span>
                                {": "}
                                <span className={styles.codeValue}>
                                    {`"${t("card.location")}"`}
                                </span>
                                {","}
                            </span>
                            <span className={styles.line}>{`  // ${t("skillsNote")}`}</span>
                            {directions.map(({ key, skills }) => (
                                <span key={key} className={styles.line}>
                                    {"  "}
                                    <span className={styles.codeKey}>{key}</span>
                                    {": ["}
                                    {skills.map((skill, index) => (
                                        <Fragment key={skill}>
                                            {index > 0 && ", "}
                                            <span className={styles.codeValue}>{`"${skill}"`}</span>
                                        </Fragment>
                                    ))}
                                    {"],"}
                                </span>
                            ))}
                            <span className={styles.line}>{"};"}</span>
                        </code>
                    </pre>
                </div>
            </Container>
        </section>
    );
}
