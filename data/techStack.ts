export type SkillLevel = "commercial" | "training" | "studied";

export type SkillAreaKey =
    | "frontend"
    | "backend"
    | "databases"
    | "integrations"
    | "testing"
    | "cloud"
    | "security"
    | "ai";

export const heroDirections = [
    "frontend",
    "backend",
    "databases",
    "integrations",
    "testing",
    "infrastructure",
    "security",
    "engineering",
] as const;

export type HeroDirectionKey = (typeof heroDirections)[number];

export interface Skill {
    name: string;
    level: SkillLevel;
    hero?: { direction: HeroDirectionKey; position: number; label?: string };
}

export interface SkillArea {
    key: SkillAreaKey;
    skills: (Skill & { level: Exclude<SkillLevel, "studied"> })[];
}

export const skillAreas: SkillArea[] = [
    {
        key: "frontend",
        skills: [
            { name: "HTML", level: "commercial" },
            { name: "CSS", level: "commercial" },
            { name: "JavaScript", level: "commercial" },
            {
                name: "TypeScript",
                level: "commercial",
                hero: { direction: "frontend", position: 3 },
            },
            {
                name: "React",
                level: "commercial",
                hero: { direction: "frontend", position: 1 },
            },
            {
                name: "Next.js",
                level: "commercial",
                hero: { direction: "frontend", position: 2 },
            },
            { name: "CSS Modules", level: "commercial" },
            { name: "Zustand", level: "commercial" },
            { name: "TanStack Query", level: "commercial" },
            { name: "React Hook Form", level: "commercial" },
            { name: "Responsive Design", level: "commercial" },
            { name: "Tailwind CSS", level: "training" },
            { name: "Axios", level: "training" },
            { name: "Leaflet", level: "training" },
        ],
    },
    {
        key: "backend",
        skills: [
            {
                name: "Node.js",
                level: "commercial",
                hero: { direction: "backend", position: 1 },
            },
            {
                name: "Express",
                level: "commercial",
                hero: { direction: "backend", position: 2 },
            },
            {
                name: "REST API",
                level: "commercial",
                hero: { direction: "backend", position: 3 },
            },
            { name: "Webhooks", level: "commercial" },
            { name: "GraphQL", level: "training" },
            { name: "JWT", level: "training" },
        ],
    },
    {
        key: "databases",
        skills: [
            {
                name: "MongoDB",
                level: "commercial",
                hero: { direction: "databases", position: 1 },
            },
            { name: "Mongoose", level: "commercial" },
            { name: "MongoDB Atlas", level: "commercial" },
            {
                name: "SQLite",
                level: "training",
                hero: { direction: "databases", position: 2 },
            },
            { name: "SQL", level: "training" },
            { name: "Prisma", level: "training" },
            {
                name: "Drizzle ORM",
                level: "training",
                hero: { direction: "databases", position: 3, label: "Drizzle" },
            },
        ],
    },
    {
        key: "integrations",
        skills: [
            {
                name: "Poster POS",
                level: "commercial",
                hero: { direction: "integrations", position: 1 },
            },
            {
                name: "Brevo",
                level: "commercial",
                hero: { direction: "integrations", position: 2 },
            },
            { name: "OpenRouteService", level: "commercial" },
            { name: "OpenStreetMap", level: "commercial" },
            { name: "Nominatim", level: "commercial" },
            {
                name: "OpenAPI",
                level: "training",
                hero: { direction: "integrations", position: 3 },
            },
            { name: "Swagger UI", level: "training" },
            { name: "Postman", level: "training" },
            { name: "Shopify Storefront API", level: "training" },
            { name: "Open-Meteo", level: "training" },
        ],
    },
    {
        key: "testing",
        skills: [
            { name: "Automated Testing", level: "commercial" },
            { name: "Integration Testing", level: "commercial" },
            { name: "Regression Testing", level: "commercial" },
            { name: "Mocking", level: "commercial" },
            {
                name: "Test-Driven Development",
                level: "commercial",
                hero: { direction: "testing", position: 1, label: "TDD" },
            },
            {
                name: "Code Review",
                level: "commercial",
                hero: { direction: "engineering", position: 3 },
            },
            { name: "Specification Review", level: "commercial" },
            {
                name: "Vitest",
                level: "training",
                hero: { direction: "testing", position: 2 },
            },
            {
                name: "Supertest",
                level: "training",
                hero: { direction: "testing", position: 3 },
            },
            { name: "Node.js Test Runner", level: "training" },
            { name: "ESLint", level: "training" },
        ],
    },
    {
        key: "cloud",
        skills: [
            { name: "Git", level: "commercial" },
            { name: "GitHub", level: "commercial" },
            {
                name: "Linux",
                level: "commercial",
                hero: { direction: "infrastructure", position: 1 },
            },
            { name: "SSH", level: "commercial" },
            { name: "Nginx", level: "commercial" },
            { name: "PM2", level: "commercial" },
            { name: "Hetzner", level: "commercial" },
            { name: "Cloudflare R2", level: "commercial" },
            { name: "HTTPS", level: "commercial" },
            { name: "DNS", level: "commercial" },
            {
                name: "AWS (EC2, S3, Lambda, ECS, CodePipeline, CloudWatch, IAM)",
                level: "training",
                hero: { direction: "infrastructure", position: 2, label: "AWS" },
            },
            { name: "Terraform", level: "training" },
            {
                name: "Docker",
                level: "training",
                hero: { direction: "infrastructure", position: 3 },
            },
            { name: "DynamoDB", level: "training" },
            {
                name: "CI/CD",
                level: "training",
                hero: { direction: "infrastructure", position: 4 },
            },
            { name: "Vercel", level: "training" },
        ],
    },
    {
        key: "security",
        skills: [
            {
                name: "Session Authentication",
                level: "commercial",
                hero: { direction: "security", position: 1, label: "Authentication" },
            },
            { name: "Password Hashing (bcrypt)", level: "commercial" },
            { name: "Rate Limiting", level: "commercial" },
            { name: "Input Validation (Joi, Celebrate, Zod)", level: "commercial" },
            {
                name: "Access Control",
                level: "commercial",
                hero: { direction: "security", position: 2 },
            },
        ],
    },
    {
        key: "ai",
        skills: [
            {
                name: "Claude Code",
                level: "commercial",
                hero: { direction: "engineering", position: 1 },
            },
            { name: "ChatGPT", level: "commercial" },
            {
                name: "Spec-Driven Development",
                level: "commercial",
                hero: { direction: "engineering", position: 2, label: "SDD" },
            },
            { name: "Requirements Engineering", level: "commercial" },
            { name: "Matt Pocock Skills", level: "training" },
            { name: "Domain Modeling", level: "training" },
        ],
    },
];

export const studiedSkills: Skill[] = [
    { name: "PostgreSQL", level: "studied" },
    { name: "Socket.IO", level: "studied" },
];
