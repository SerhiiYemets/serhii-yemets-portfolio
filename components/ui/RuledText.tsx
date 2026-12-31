import type { ReactNode } from "react";

import Reveal from "@/components/ui/Reveal";
import styles from "./RuledText.module.css";

interface RuledTextProps {
    children: ReactNode;
    delay?: number;
}

export default function RuledText({ children, delay }: RuledTextProps) {
    return (
        <Reveal className={styles.text} delay={delay}>
            {children}
        </Reveal>
    );
}
