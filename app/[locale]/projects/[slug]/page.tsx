import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import clsx from "clsx";
import { ArrowLeft, ArrowUpRight, Cloud, Code, ExternalLink } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { ensureLocale } from "@/i18n/locale";
import { buildPageMetadata } from "@/i18n/metadata";
import { projectsMeta } from "@/data/projects";
import {
    getLocalizedProject,
    getProjectCover,
    isSushiMaxProject,
    projectCategoryHrefs,
} from "@/lib/projects";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Tag, TagList } from "@/components/ui/Tag";
import TechnicalCover from "@/components/ui/TechnicalCover";
import { GitHubIcon } from "@/components/ui/icons";
import TrackedLink from "@/components/analytics/TrackedLink";
import TrackProjectView from "@/components/analytics/TrackProjectView";
import styles from "./ProjectPage.module.css";

interface ProjectPageProps {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
}

export function generateStaticParams() {
    return routing.locales.flatMap((locale) =>
        projectsMeta.map((project) => ({ locale, slug: project.slug }))
    );
}

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { locale: rawLocale, slug } = await params;
    const locale = ensureLocale(rawLocale);
    const project = getLocalizedProject(locale, slug);

    if (!project) {
        const t = await getTranslations({ locale, namespace: "errors.notFound" });
        return { title: t("title") };
    }

    const cover = getProjectCover(project);

    return buildPageMetadata({
        locale,
        path: `/projects/${slug}`,
        title: project.title,
        description: project.shortDescription,
        image: cover.kind === "image" ? cover.src : undefined,
    });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { locale: rawLocale, slug } = await params;
    const locale = ensureLocale(rawLocale);
    setRequestLocale(locale);

    const project = getLocalizedProject(locale, slug);

    if (!project) {
        notFound();
    }

    const t = await getTranslations("projectDetails");
    const tCategory = await getTranslations("projectCategories");
    const tPages = await getTranslations("projectsPages");

    const cover = getProjectCover(project);
    const gallery = project.images?.slice(1) ?? [];
    const hasLinks = Boolean(project.github || project.demo);
    const { caseStudy } = project;
    const caseStudyBlocks = [
        { key: "features", title: t("keyFeatures"), items: caseStudy.features },
        { key: "contribution", title: t("myContribution"), items: caseStudy.contribution },
        { key: "engineering", title: t("engineering"), items: caseStudy.engineering },
        { key: "outcome", title: t("outcome"), items: caseStudy.outcome ?? [] },
    ].filter(({ items }) => items.length > 0);

    return (
        <article className={styles.page}>
            <TrackProjectView project={project.title} />

            <Container className={styles.container}>
                <Link
                    href={projectCategoryHrefs[project.category]}
                    className={styles.backLink}
                >
                    <ArrowLeft size={16} />
                    {tPages(`${project.category}.back`)}
                </Link>

                <Reveal className={styles.header}>
                    <p className={styles.category}>
                        <Tag variant="accent">{tCategory(project.category)}</Tag>
                    </p>

                    <h1 className={styles.title}>{project.title}</h1>

                    <p className={styles.lede}>{project.shortDescription}</p>

                    {hasLinks && (
                        <div className={styles.headerActions}>
                            {project.demo && (
                                <Button
                                    as={TrackedLink}
                                    variant="primary"
                                    href={project.demo}
                                    event="demo_click"
                                    eventParams={{ project: project.title }}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <ExternalLink size={17} />
                                    {t("liveDemo")}
                                </Button>
                            )}

                            {project.github && (
                                <Button
                                    as={TrackedLink}
                                    variant="outlined"
                                    href={project.github}
                                    event="project_github_click"
                                    eventParams={{ project: project.title }}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <GitHubIcon size={17} />
                                    {t("viewCode")}
                                </Button>
                            )}
                        </div>
                    )}
                </Reveal>

                <Reveal
                    className={clsx(
                        styles.cover,
                        cover.kind === "image" && styles.imageCover,
                        isSushiMaxProject(project) && styles.sushiMaxCover
                    )}
                    delay={0.05}
                >
                    {cover.kind === "image" ? (
                        <Image
                            src={cover.src}
                            alt={project.title}
                            fill
                            preload
                            quality={90}
                            sizes="(max-width: 1200px) 100vw, 1152px"
                            className={styles.image}
                        />
                    ) : (
                        <TechnicalCover cover={cover} title={project.title} />
                    )}
                </Reveal>

                <div className={styles.layout}>
                    <div className={styles.main}>
                        <Reveal className={styles.block}>
                            <h2 className={styles.blockTitle}>{t("overview")}</h2>
                            <p className={styles.paragraph}>{project.fullDescription}</p>
                        </Reveal>

                        {caseStudyBlocks.map(({ key, title, items }) => (
                            <Reveal
                                key={key}
                                className={clsx(
                                    styles.block,
                                    key === "outcome" && styles.outcome
                                )}
                            >
                                <h2 className={styles.blockTitle}>{title}</h2>
                                <ul className={styles.timeline}>
                                    {items.map((item) => (
                                        <li key={item} className={styles.timelineItem}>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        ))}
                    </div>

                    <Card as="aside" variant="static" className={styles.sidebar}>
                        <div className={styles.panel}>
                            <h3 className={styles.panelTitle}>{t("details")}</h3>

                            <dl className={styles.details}>
                                <div className={styles.detailRow}>
                                    <dt>{t("role")}</dt>
                                    <dd>{project.role}</dd>
                                </div>

                                {project.duration && (
                                    <div className={styles.detailRow}>
                                        <dt>{t("duration")}</dt>
                                        <dd>{project.duration}</dd>
                                    </div>
                                )}

                                <div className={styles.detailRow}>
                                    <dt>{t("category")}</dt>
                                    <dd>{tCategory(project.category)}</dd>
                                </div>
                            </dl>
                        </div>

                        {project.technologies.length > 0 && (
                            <div className={styles.panel}>
                                <h3 className={styles.panelTitle}>
                                    <Code
                                        size={18}
                                        aria-hidden="true"
                                        className={styles.productIcon}
                                    />
                                    {t("technologies")}
                                </h3>
                                <TagList className={styles.tags}>
                                    {project.technologies.map((tech) => (
                                        <li key={tech}>{tech}</li>
                                    ))}
                                </TagList>
                            </div>
                        )}

                        {project.infrastructure && (
                            <div className={styles.panel}>
                                <h3 className={styles.panelTitle}>
                                    <Cloud
                                        size={18}
                                        aria-hidden="true"
                                        className={styles.deliveryIcon}
                                    />
                                    {t("infrastructure")}
                                </h3>
                                <TagList className={styles.tags}>
                                    {project.infrastructure.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </TagList>
                            </div>
                        )}

                        {hasLinks && (
                            <div className={styles.panel}>
                                <h3 className={styles.panelTitle}>{t("links")}</h3>
                                {project.demo && (
                                    <TrackedLink
                                        href={project.demo}
                                        event="demo_click"
                                        eventParams={{ project: project.title }}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.panelLink}
                                    >
                                        <ExternalLink size={16} />
                                        {t("liveDemo")}
                                        <ArrowUpRight
                                            size={15}
                                            className={styles.linkArrow}
                                        />
                                    </TrackedLink>
                                )}

                                {project.github && (
                                    <TrackedLink
                                        href={project.github}
                                        event="project_github_click"
                                        eventParams={{ project: project.title }}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.panelLink}
                                    >
                                        <GitHubIcon size={16} />
                                        {t("githubRepository")}
                                        <ArrowUpRight
                                            size={15}
                                            className={styles.linkArrow}
                                        />
                                    </TrackedLink>
                                )}
                            </div>
                        )}
                    </Card>
                </div>

                {gallery.length > 0 && (
                    <Reveal className={styles.gallery}>
                        <h2 className={styles.galleryTitle}>{t("gallery")}</h2>
                        <div className={styles.galleryItems}>
                            {gallery.map((image) => (
                                <div key={image} className={styles.galleryItem}>
                                    <Image
                                        src={image}
                                        alt={project.title}
                                        fill
                                        quality={90}
                                        sizes="(max-width: 1200px) 100vw, 1152px"
                                        className={styles.image}
                                    />
                                </div>
                            ))}
                        </div>
                    </Reveal>
                )}
            </Container>
        </article>
    );
}
