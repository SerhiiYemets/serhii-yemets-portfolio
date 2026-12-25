import {
    heroDirections,
    skillAreas,
    studiedSkills,
    type HeroDirectionKey,
    type SkillAreaKey,
    type SkillLevel,
} from "@/data/techStack";

interface SkillGroup {
    level: SkillLevel;
    skills: string[];
}

interface GroupedSkillArea {
    key: SkillAreaKey;
    groups: SkillGroup[];
}

interface HeroDirection {
    key: HeroDirectionKey;
    skills: string[];
}

const areaLevels: SkillLevel[] = ["commercial", "training"];

export function getHeroDirections(): HeroDirection[] {
    const picks = skillAreas
        .flatMap((area) => area.skills)
        .flatMap(({ name, hero }) => (hero ? [{ label: name, ...hero }] : []));

    return heroDirections.map((key) => ({
        key,
        skills: picks
            .filter((pick) => pick.direction === key)
            .sort((a, b) => a.position - b.position)
            .map((pick) => pick.label),
    }));
}

export function getSkillAreas(): GroupedSkillArea[] {
    return skillAreas.map(({ key, skills }) => ({
        key,
        groups: areaLevels
            .map((level) => ({
                level,
                skills: skills.filter((skill) => skill.level === level).map((skill) => skill.name),
            }))
            .filter((group) => group.skills.length > 0),
    }));
}

export function getStudiedSkills(): string[] {
    return studiedSkills.map((skill) => skill.name);
}
