import type { ComponentProps, ElementType } from "react";
import clsx from "clsx";

import styles from "./Button.module.css";

type ButtonProps<T extends ElementType> = {
    as: T;
    variant: "primary" | "outlined";
    size?: "default" | "compact" | "icon";
} & Omit<ComponentProps<T>, "as" | "variant" | "size">;

export default function Button<T extends ElementType>({
    as,
    variant,
    size = "default",
    className,
    ...props
}: ButtonProps<T>) {
    const Component: ElementType = as;

    return (
        <Component
            className={clsx(styles.button, styles[variant], styles[size], className)}
            {...props}
        />
    );
}
