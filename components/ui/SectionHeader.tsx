import type { ReactNode } from "react";
import clsx from "clsx";

import Reveal from "@/components/ui/Reveal";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
    eyebrow: string;
    title: string;
    description?: string;
    layout?: "stacked" | "column";
    children?: ReactNode;
}

export default function SectionHeader({
    eyebrow,
    title,
    description,
    layout = "stacked",
    children,
}: SectionHeaderProps) {
    return (
        <Reveal className={clsx(layout === "stacked" && styles.stacked)}>
            <p className={styles.eyebrow}>{eyebrow}</p>

            <h2 className={styles.title}>{title}</h2>

            {description && <p className={styles.description}>{description}</p>}

            {children}
        </Reveal>
    );
}
