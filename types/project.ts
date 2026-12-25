export type ProjectCategory = "commercial" | "team" | "pet";

export type ProjectSlug =
    | "food-delivery"
    | "relax-map"
    | "travel-trucks"
    | "notehub"
    | "yoga-bloom"
    | "furniture-store"
    | "fashion-ecommerce";

export interface ProjectMeta {
    id: string;
    slug: ProjectSlug;
    category: ProjectCategory;
    featuredOrder?: number;
    technologies: string[];
    infrastructure?: string[];
    github?: string;
    demo?: string;
    images: string[];
}

export interface ProjectKeyFact {
    label: string;
    value: string;
}

export interface ProjectCaseStudy {
    features: string[];
    contribution: string[];
    engineering: string[];
    outcome: string[];
}

export interface ProjectContent {
    title: string;
    shortDescription: string;
    fullDescription: string;
    role: string;
    duration?: string;
    keyFacts?: ProjectKeyFact[];
    caseStudy?: ProjectCaseStudy;
    contribution?: string[];
    responsibilities?: string[];
    challenges?: string[];
}

export type Project = ProjectMeta & ProjectContent;
