import type { ReactNode } from "react";
import clsx from "clsx";

import Reveal from "@/components/ui/Reveal";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    layout?: "stacked" | "column";
    headingLevel?: "h1" | "h2";
    children?: ReactNode;
}

export default function SectionHeader({
    eyebrow,
    title,
    description,
    layout = "stacked",
    headingLevel: Heading = "h2",
    children,
}: SectionHeaderProps) {
    return (
        <Reveal className={clsx(layout === "stacked" && styles.stacked)}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}

            <Heading className={clsx(styles.title, Heading === "h1" && styles.pageTitle)}>
                {title}
            </Heading>

            {description && <p className={styles.description}>{description}</p>}

            {children}
        </Reveal>
    );
}
