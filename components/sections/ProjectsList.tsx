import { useTranslations } from "next-intl";

import type { Project, ProjectCategory } from "@/types/project";
import ProjectCard from "@/components/cards/ProjectCard";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./ProjectsList.module.css";

interface ProjectsListProps {
    category: ProjectCategory;
    projects: Project[];
}

export default function ProjectsList({ category, projects }: ProjectsListProps) {
    const t = useTranslations("projectsPages");

    return (
        <section className={styles.section}>
            <Container>
                <SectionHeader
                    eyebrow={t("eyebrow")}
                    title={t(`${category}.title`)}
                    description={t(`${category}.description`)}
                    headingLevel="h1"
                />

                {projects.length > 0 ? (
                    <div className={styles.grid}>
                        {projects.map((project, index) => (
                            <Reveal
                                key={project.id}
                                className={styles.cardWrap}
                                delay={(index % 3) * 0.08}
                            >
                                <ProjectCard project={project} headingLevel="h2" />
                            </Reveal>
                        ))}
                    </div>
                ) : (
                    <p className={styles.empty}>{t("empty")}</p>
                )}
            </Container>
        </section>
    );
}
