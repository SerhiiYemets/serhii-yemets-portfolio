import clsx from "clsx";
import {
    BrainCircuit,
    Cloud,
    Code,
    Database,
    FlaskConical,
    Plug,
    Server,
    ShieldCheck,
    type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import type { SkillAreaKey, SkillLevel } from "@/data/techStack";
import { getSkillAreas, getStudiedSkills } from "@/lib/techStack";
import { TagList } from "@/components/ui/Tag";
import styles from "./SkillMatrix.module.css";

const areaMarks: Record<SkillAreaKey, { icon: LucideIcon; group: string }> = {
    frontend: { icon: Code, group: styles.product },
    backend: { icon: Server, group: styles.product },
    databases: { icon: Database, group: styles.data },
    integrations: { icon: Plug, group: styles.data },
    testing: { icon: FlaskConical, group: styles.delivery },
    cloud: { icon: Cloud, group: styles.delivery },
    security: { icon: ShieldCheck, group: styles.delivery },
    ai: { icon: BrainCircuit, group: styles.product },
};

const columnLevels: SkillLevel[] = ["commercial", "training"];

export default function SkillMatrix() {
    const t = useTranslations("techStack");

    return (
        <>
            <div className={styles.matrix}>
                <ul className={styles.legend}>
                    {columnLevels.map((level) => (
                        <li key={level} className={clsx(styles.legendItem, styles[level])}>
                            <LevelName level={level} />
                            <p className={styles.levelDescription}>
                                {t(`levels.${level}.description`)}
                            </p>
                        </li>
                    ))}
                </ul>

                {getSkillAreas().map(({ key, groups }) => {
                    const { icon: Icon, group } = areaMarks[key];

                    return (
                        <div key={key} className={styles.row}>
                            <h3 className={clsx(styles.area, group)}>
                                <Icon size={20} aria-hidden="true" />
                                {t(`categories.${key}`)}
                            </h3>

                            {groups.map(({ level, skills }) => (
                                <div key={level} className={clsx(styles.cell, styles[level])}>
                                    <LevelName level={level} className={styles.cellLevel} />
                                    <SkillList level={level} skills={skills} />
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>

            <div className={styles.studied}>
                <LevelName level="studied" />
                <p className={styles.levelDescription}>{t("levels.studied.description")}</p>
                <SkillList level="studied" skills={getStudiedSkills()} />
            </div>
        </>
    );
}

function LevelName({ level, className }: { level: SkillLevel; className?: string }) {
    const t = useTranslations("techStack.levels");

    return (
        <p className={clsx(styles.level, className)}>
            <span className={clsx(styles.marker, styles[`${level}Marker`])} aria-hidden="true" />
            {t(`${level}.name`)}
        </p>
    );
}

function SkillList({ level, skills }: { level: SkillLevel; skills: string[] }) {
    const t = useTranslations("techStack.levels");

    return (
        <TagList className={styles.list} aria-label={t(`${level}.name`)}>
            {skills.map((skill) => (
                <li key={skill}>{skill}</li>
            ))}
        </TagList>
    );
}
