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
import Reveal from "@/components/ui/Reveal";
import styles from "./SkillAreas.module.css";

const icons: Record<SkillAreaKey, LucideIcon> = {
    frontend: Code,
    backend: Server,
    databases: Database,
    integrations: Plug,
    testing: FlaskConical,
    cloud: Cloud,
    security: ShieldCheck,
    ai: BrainCircuit,
};

const levels: SkillLevel[] = ["commercial", "training", "studied"];

export default function SkillAreas() {
    const t = useTranslations("techStack");

    return (
        <>
            <Reveal>
                <ul className={styles.legend}>
                    {levels.map((level) => (
                        <li key={level} className={styles.legendItem}>
                            <LevelName level={level} />
                            <span>{t(`levels.${level}.description`)}</span>
                        </li>
                    ))}
                </ul>
            </Reveal>

            <div className={styles.grid}>
                {getSkillAreas().map(({ key, groups }, index) => {
                    const Icon = icons[key];

                    return (
                        <Reveal key={key} className={styles.card} delay={(index % 2) * 0.08}>
                            <h3 className={styles.cardTitle}>
                                <Icon size={20} aria-hidden="true" />
                                {t(`categories.${key}`)}
                            </h3>

                            {groups.map(({ level, skills }) => (
                                <div key={level} className={styles.group}>
                                    <LevelName level={level} />
                                    <SkillList level={level} skills={skills} />
                                </div>
                            ))}
                        </Reveal>
                    );
                })}
            </div>

            <Reveal className={styles.studiedLine}>
                <LevelName level="studied" />
                <SkillList level="studied" skills={getStudiedSkills()} />
            </Reveal>
        </>
    );
}

function LevelName({ level }: { level: SkillLevel }) {
    const t = useTranslations("techStack.levels");

    return (
        <p className={styles.level}>
            <span className={`${styles.marker} ${styles[level]}`} aria-hidden="true" />
            {t(`${level}.name`)}
        </p>
    );
}

function SkillList({ level, skills }: { level: SkillLevel; skills: string[] }) {
    const t = useTranslations("techStack.levels");

    return (
        <ul className={styles.list} aria-label={t(`${level}.name`)}>
            {skills.map((skill) => (
                <li key={skill}>{skill}</li>
            ))}
        </ul>
    );
}
