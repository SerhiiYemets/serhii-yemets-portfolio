import { useTranslations } from "next-intl";

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import VideoLightbox from "@/components/ui/VideoLightbox";
import styles from "./VideoIntroduction.module.css";

const VIDEO_ID = "CIY8qymwFUg";

export default function VideoIntroduction() {
    const t = useTranslations();

    return (
        <section className={styles.section} id="video-introduction">
            <Container className={styles.container}>
                <SectionHeader
                    eyebrow={t("videoIntro.subtitle")}
                    title={t("videoIntro.title")}
                    layout="column"
                />

                <Reveal delay={0.08}>
                    <VideoLightbox
                        videoId={VIDEO_ID}
                        alt={t("videoIntro.alt")}
                        playLabel={t("videoIntro.play")}
                        closeLabel={t("videoIntro.close")}
                        caption="Serhii Yemets"
                        captionMeta={t("hero.card.role")}
                    />
                </Reveal>
            </Container>
        </section>
    );
}
