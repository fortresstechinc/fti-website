import { craneBriefingUrl, craneClose } from "@/content/crane";
import { ArrowButton } from "@/components/ui/ArrowButton";
import styles from "./Crane.module.css";

export function CraneClose() {
  return (
    <section className={styles.closeWrap} aria-labelledby="close-heading">
      <div className={styles.closePanel}>
        <p className={styles.trackLine}>{craneClose.track}</p>
        <div className={styles.closeCta}>
          <h2 id="close-heading" className="display-l">
            {craneClose.heading}
          </h2>
          <div className={styles.closeActions}>
            <ArrowButton href={craneBriefingUrl} tone="light" live target="_blank" rel="noopener noreferrer">
              {craneClose.cta}
            </ArrowButton>
            <p className={styles.phoneLine}>
              <a href={craneClose.phone.href}>{craneClose.phone.display}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
