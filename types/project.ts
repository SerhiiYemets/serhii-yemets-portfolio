export type ProjectCategory = "commercial" | "team" | "pet";

export type ProjectSlug =
    | "food-delivery"
    | "relax-map"
    | "travel-trucks"
    | "notehub"
    | "yoga-bloom"
    | "furniture-store"
    | "fashion-ecommerce"
    | "inventory-api"
    | "mediateka-api"
    | "watch-next"
    | "weather-api";

export type CoverMotif = "stock" | "catalog" | "weather" | "watchlist";

export interface TechnicalCoverMeta {
    motif: CoverMotif;
    endpoints?: string[];
}

type ProjectMedia =
    | { images: [string, ...string[]]; technicalCover?: undefined }
    | { images?: undefined; technicalCover: TechnicalCoverMeta };

export type ProjectMeta = ProjectMedia & {
    id: string;
    slug: ProjectSlug;
    category: ProjectCategory;
    featuredOrder?: number;
    technologies: string[];
    infrastructure?: string[];
    github?: string;
    demo?: string;
};

export interface ProjectKeyFact {
    label: string;
    value: string;
}

export interface ProjectCaseStudy {
    features: string[];
    contribution: string[];
    engineering: string[];
    outcome?: string[];
}

export interface ProjectContent {
    title: string;
    shortDescription: string;
    fullDescription: string;
    role: string;
    duration?: string;
    keyFacts?: ProjectKeyFact[];
    coverHighlights?: string[];
    caseStudy?: ProjectCaseStudy;
    contribution?: string[];
    responsibilities?: string[];
    challenges?: string[];
}

export interface TechnicalProjectCover {
    kind: "technical";
    motif: CoverMotif;
    endpoints: string[];
    items: string[];
}

export type ProjectCover = { kind: "image"; src: string } | TechnicalProjectCover;

export type Project = ProjectMeta & ProjectContent;
