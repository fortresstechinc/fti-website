import { craneSites } from "@/content/crane";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Crane.module.css";

export function CraneSites() {
  return (
    <section className={styles.section} aria-labelledby="sites-heading">
      <div className={styles.sectionHead}>
        <h2 id="sites-heading" className="display-m">
          {craneSites.heading}
        </h2>
      </div>
      <ul className={styles.siteGrid}>
        {craneSites.cards.map((card, i) => (
          <Reveal key={card.title} as="li" delay={i * 0.08} className={styles.siteCard}>
            <p className={`label ${styles.siteKicker}`}>{card.kicker}</p>
            <h3 className={styles.siteTitle}>{card.title}</h3>
            <p className="muted">{card.body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
