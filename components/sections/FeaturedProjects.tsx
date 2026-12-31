import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import {
    getFeaturedProjects,
    getProjectCounts,
    projectCategoryHrefs,
} from "@/lib/projects";
import type { ProjectCategory } from "@/types/project";
import ProjectCard from "@/components/cards/ProjectCard";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./FeaturedProjects.module.css";

const categories: ProjectCategory[] = ["commercial", "team", "pet"];

export default function FeaturedProjects() {
    const locale = useLocale();
    const t = useTranslations("featuredProjects");
    const tPages = useTranslations("projectsPages");
    const [primaryProject, ...otherProjects] = getFeaturedProjects(locale);
    const counts = getProjectCounts();

    return (
        <section id="projects" className={styles.section}>
            <Container>
                <SectionHeader
                    eyebrow={t("subtitle")}
                    title={t("title")}
                    description={t("description")}
                />

                <Reveal className={styles.primary}>
                    <ProjectCard
                        project={primaryProject}
                        primary
                        imageSizes="(max-width: 540px) 200vw, (max-width: 900px) 100vw, 720px"
                    />
                </Reveal>

                <div className={styles.grid}>
                    {otherProjects.map((project, index) => (
                        <Reveal
                            key={project.id}
                            className={styles.cardWrap}
                            delay={index * 0.08}
                        >
                            <ProjectCard
                                project={project}
                                imageSizes="(max-width: 900px) 100vw, 384px"
                            />
                        </Reveal>
                    ))}
                </div>

                <ul className={styles.categories}>
                    {categories.map((category) => (
                        <li key={category}>
                            <Button
                                as={Link}
                                variant="outlined"
                                href={projectCategoryHrefs[category]}
                                className={styles.categoryLink}
                            >
                                {tPages(`${category}.title`)}
                                <span className={styles.count}>{counts[category]}</span>
                                <ArrowRight size={18} />
                            </Button>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
