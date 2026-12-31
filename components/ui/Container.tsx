import type { ComponentPropsWithoutRef, ElementType } from "react";
import clsx from "clsx";

import styles from "./Container.module.css";

type ContainerProps<T extends ElementType> = {
    as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export default function Container<T extends ElementType = "div">({
    as,
    className,
    ...props
}: ContainerProps<T>) {
    const Component: ElementType = as ?? "div";

    return <Component className={clsx(styles.container, className)} {...props} />;
}
