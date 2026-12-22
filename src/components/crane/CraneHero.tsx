import Image from "next/image";
import { craneBriefingUrl, craneHero } from "@/content/crane";
import { TopNav } from "@/components/chrome/TopNav";
import { ArrowButton } from "@/components/ui/ArrowButton";
import styles from "./Crane.module.css";

export function CraneHero() {
  return (
    <section className={styles.heroWrap} aria-labelledby="crane-heading">
      <div className={styles.hero}>
        <TopNav tone="light" />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.expansion}>{craneHero.eyebrow}</p>
            <h1 id="crane-heading" className={`display-l ${styles.heroHeadline}`}>
              {craneHero.headline}
            </h1>
            <p className={`lede ${styles.heroSubhead}`}>{craneHero.subhead}</p>
            <p className={styles.heroHook}>{craneHero.hook}</p>
            <div className={styles.heroActions}>
              <ArrowButton href={craneBriefingUrl} tone="dark" live target="_blank" rel="noopener noreferrer">
                {craneHero.primaryCta}
              </ArrowButton>
              <a className={styles.secondaryCta} href="#specs">
                {craneHero.secondaryCta}
              </a>
            </div>
          </div>
          <div className={styles.heroStage}>
            <Image
              className={styles.heroImage}
              src={craneHero.image.src}
              alt={craneHero.image.alt}
              width={craneHero.image.width}
              height={craneHero.image.height}
              sizes="(max-width: 900px) 92vw, 52vw"
              preload
            />
          </div>
        </div>
      </div>
    </section>
  );
}
