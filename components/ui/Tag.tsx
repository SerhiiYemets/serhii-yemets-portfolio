import type { ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

import styles from "./Tag.module.css";

interface TagProps extends ComponentPropsWithoutRef<"span"> {
    variant?: "neutral" | "muted" | "accent" | "overlay";
}

export function Tag({ variant = "neutral", className, ...props }: TagProps) {
    return <span className={clsx(styles.tag, styles[variant], className)} {...props} />;
}

export function TagList({ className, ...props }: ComponentPropsWithoutRef<"ul">) {
    return <ul className={clsx(styles.list, className)} {...props} />;
}
