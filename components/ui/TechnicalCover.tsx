import clsx from "clsx";

import type { CoverMotif, TechnicalProjectCover } from "@/types/project";
import styles from "./TechnicalCover.module.css";

interface TechnicalCoverProps {
    cover: TechnicalProjectCover;
    title: string;
}

const motifShapes: Record<CoverMotif, number> = {
    stock: 6,
    catalog: 7,
    weather: 6,
    watchlist: 3,
};

export default function TechnicalCover({ cover, title }: TechnicalCoverProps) {
    const { motif, endpoints, items } = cover;

    return (
        <div className={clsx(styles.cover, styles[motif])}>
            <div className={styles.inner}>
                <div className={styles.motif} aria-hidden="true">
                    {Array.from({ length: motifShapes[motif] }, (_, index) => (
                        <span key={index} />
                    ))}
                </div>

                <div className={styles.text}>
                    <p className={styles.title}>{title}</p>

                    {endpoints.map((endpoint) => (
                        <code key={endpoint} className={styles.endpoint}>
                            {endpoint}
                        </code>
                    ))}

                    <ul className={styles.items}>
                        {items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
