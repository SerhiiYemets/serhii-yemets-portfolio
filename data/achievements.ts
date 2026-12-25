import type { StaticImageData } from "next/image";

import epamPreview from "@/public/certificates/epam-aws-cicd.webp";
import goitPreview from "@/public/certificates/goit-fullstack.webp";
import type { SkillLevel } from "@/data/techStack";

export interface Achievement {
    key: "goit" | "awsChallenge";
    name: string;
    figures: ("hours" | "teamProjects" | "tasks" | "place")[];
    level?: SkillLevel;
    topics: string[];
    certificate?: { url: string; preview: StaticImageData };
}

export const achievements: Achievement[] = [
    {
        key: "goit",
        name: "GoIT Fullstack Developer",
        figures: ["hours", "teamProjects"],
        topics: [
            "HTML",
            "CSS",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Node.js",
            "TanStack Query",
            "Formik",
            "Vite",
            "Responsive Design",
            "Authentication",
            "Databases",
        ],
        certificate: {
            url: "/certificates/goit-fullstack.pdf",
            preview: goitPreview,
        },
    },
    {
        key: "awsChallenge",
        name: "EPAM AWS Challenge: CI/CD",
        figures: ["tasks", "place"],
        level: "training",
        topics: [
            "CodePipeline",
            "CodeBuild",
            "CodeDeploy",
            "ECS",
            "Lambda",
            "S3",
            "CloudWatch",
            "IAM",
        ],
        certificate: {
            url: "/certificates/epam-aws-cicd.pdf",
            preview: epamPreview,
        },
    },
];
