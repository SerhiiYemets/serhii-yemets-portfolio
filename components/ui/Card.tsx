import type { ComponentPropsWithoutRef, ElementType } from "react";
import clsx from "clsx";

import styles from "./Card.module.css";

type CardProps<T extends ElementType> = {
    as: T;
    variant: "standard" | "primary" | "static";
} & Omit<ComponentPropsWithoutRef<T>, "as" | "variant">;

export default function Card<T extends ElementType>({
    as,
    variant,
    className,
    ...props
}: CardProps<T>) {
    const Component: ElementType = as;

    return <Component className={clsx(styles.card, styles[variant], className)} {...props} />;
}
