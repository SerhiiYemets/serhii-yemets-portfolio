import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import clsx from "clsx";

import { Link } from "@/i18n/navigation";
import { getProjectCover, isSushiMaxProject } from "@/lib/projects";
import { Project } from "@/types/project";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Tag, TagList } from "@/components/ui/Tag";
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
    imageSizes = "(max-width: 900px) 100vw, 384px",
    headingLevel: Heading = "h3",
}: ProjectCardProps) {
    const t = useTranslations();
    const cover = getProjectCover(project);
    const isSushiMax = isSushiMaxProject(project);
    const keyFacts = primary ? project.keyFacts : undefined;
    const factsId = `${project.slug}-facts`;
    const technologies = project.technologies.slice(0, 4);
    const hiddenCount = project.technologies.length - technologies.length;
    const action = (
        <>
            {t("projectCard.viewProject")}
            <ArrowUpRight size={17} />
        </>
    );

    return (
        <Card
            as={Link}
            variant={primary ? "primary" : "standard"}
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
                    <div className={clsx(styles.media, isSushiMax && styles.sushiMaxMedia)}>
                        <Image
                            src={cover.src}
                            alt={project.title}
                            fill
                            quality={90}
                            sizes={imageSizes}
                            className={styles.image}
                        />
                    </div>
                ) : (
                    <TechnicalCover cover={cover} title={project.title} />
                )}

                {!isSushiMax && (
                    <div className={styles.badges}>
                        <Tag variant="overlay">
                            {t(`projectCategories.${project.category}`)}
                        </Tag>
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.meta}>
                    {isSushiMax && (
                        <Tag variant="accent">
                            {t(`projectCategories.${project.category}`)}
                        </Tag>
                    )}

                    <span className={styles.role}>{project.role}</span>

                    {project.duration && (
                        <span className={styles.duration}>{project.duration}</span>
                    )}
                </div>

                <Heading className={styles.title}>{project.title}</Heading>

                <p className={styles.description}>{project.shortDescription}</p>

                {primary ? (
                    <TagList className={styles.techList}>
                        {technologies.map((tech) => (
                            <li key={tech}>{tech}</li>
                        ))}

                        {hiddenCount > 0 && <li className={styles.moreCount}>+{hiddenCount}</li>}
                    </TagList>
                ) : (
                    cover.kind === "image" && (
                        <div className={styles.tech}>
                            {technologies.map((tech) => (
                                <Tag key={tech}>{tech}</Tag>
                            ))}

                            {hiddenCount > 0 && <Tag variant="muted">+{hiddenCount}</Tag>}
                        </div>
                    )
                )}

                {primary ? (
                    <Button as="span" variant="outlined" size="compact" className={styles.cta}>
                        {action}
                    </Button>
                ) : (
                    <span className={styles.action}>{action}</span>
                )}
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
        </Card>
    );
}
