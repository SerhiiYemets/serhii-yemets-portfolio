import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import clsx from "clsx";

import { Link } from "@/i18n/navigation";
import { getProjectCover } from "@/lib/projects";
import { Project } from "@/types/project";
import TechnicalCover from "@/components/ui/TechnicalCover";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
    project: Project;
    primary?: boolean;
    imageSizes?: string;
    headingLevel?: "h2" | "h3";
}

export default function ProjectCard({
    project,
    primary = false,
    imageSizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px",
    headingLevel: Heading = "h3",
}: ProjectCardProps) {
    const t = useTranslations();
    const cover = getProjectCover(project);
    const keyFacts = primary ? project.keyFacts : undefined;
    const factsId = `${project.slug}-facts`;

    return (
        <Link
            href={`/projects/${project.slug}`}
            className={clsx(styles.card, primary && styles.primary)}
            aria-label={`${t("projectCard.viewProject")}: ${project.title}`}
            aria-describedby={keyFacts && factsId}
        >
            <div
                className={clsx(
                    styles.imageWrap,
                    cover.kind === "technical" && styles.technicalWrap
                )}
            >
                {cover.kind === "image" ? (
                    <Image
                        src={cover.src}
                        alt={project.title}
                        fill
                        quality={90}
                        sizes={imageSizes}
                        className={styles.image}
                    />
                ) : (
                    <TechnicalCover cover={cover} title={project.title} />
                )}

                {!primary && (
                    <div className={styles.badges}>
                        <span className={styles.category}>
                            {t(`projectCategories.${project.category}`)}
                        </span>
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.meta}>
                    {primary && (
                        <span className={styles.category}>
                            {t(`projectCategories.${project.category}`)}
                        </span>
                    )}

                    <span className={styles.role}>{project.role}</span>

                    {project.duration && (
                        <span className={styles.duration}>{project.duration}</span>
                    )}
                </div>

                <Heading className={styles.title}>{project.title}</Heading>

                <p className={styles.description}>{project.shortDescription}</p>

                {cover.kind === "image" && (
                    <div className={styles.tech}>
                        {project.technologies.slice(0, 4).map((tech) => (
                            <span key={tech} className={styles.tag}>
                                {tech}
                            </span>
                        ))}

                        {project.technologies.length > 4 && (
                            <span className={styles.tagMore}>
                                +{project.technologies.length - 4}
                            </span>
                        )}
                    </div>
                )}

                <span className={styles.cta}>
                    {t("projectCard.viewProject")}
                    <ArrowUpRight size={17} />
                </span>
            </div>

            {keyFacts && (
                <dl id={factsId} className={styles.facts}>
                    {keyFacts.map(({ label, value }) => (
                        <div key={label} className={styles.fact}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            )}
        </Link>
    );
}
