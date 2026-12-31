"use client";

import { animate, inView } from "framer-motion";
import {
    useLayoutEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from "react";

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    duration?: number;
}

const subscribe = () => () => {};

export default function Reveal({
    children,
    className,
    delay = 0,
    y = 20,
    duration = 0.6,
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isHydrating = useSyncExternalStore(
        subscribe,
        () => false,
        () => true
    );
    const [isServerRendered] = useState(isHydrating);

    useLayoutEffect(() => {
        const element = ref.current;

        if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        if (isServerRendered && element.getBoundingClientRect().top < window.innerHeight) {
            return;
        }

        element.style.opacity = "0";
        element.style.transform = `translateY(${y}px)`;

        let animation: ReturnType<typeof animate> | undefined;

        const stopObserving = inView(
            element,
            () => {
                animation = animate(
                    element,
                    { opacity: [0, 1], y: [y, 0] },
                    { duration, delay, ease: [0.22, 1, 0.36, 1] }
                );
            },
            { amount: 0.2 }
        );

        return () => {
            stopObserving();
            animation?.stop();
            element.style.opacity = "";
            element.style.transform = "";
        };
    }, [isServerRendered, delay, y, duration]);

    return (
        <div ref={ref} data-motion className={className}>
            {children}
        </div>
    );
}
