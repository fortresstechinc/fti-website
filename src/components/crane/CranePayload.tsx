import Image from "next/image";
import { cranePayload } from "@/content/crane";
import styles from "./Crane.module.css";

export function CranePayload() {
  return (
    <section className={styles.section} id="payload" aria-labelledby="payload-heading">
      <div className={styles.sectionHead}>
        <h2 id="payload-heading" className="display-m">
          {cranePayload.heading}
        </h2>
        <p className="lede muted">{cranePayload.body}</p>
      </div>
      <div className={styles.payloadGrid}>
        <figure className={styles.payloadFigure}>
          <div className={styles.lightWell}>
            <Image
              className={styles.payloadImage}
              src={cranePayload.image.src}
              alt={cranePayload.image.alt}
              width={cranePayload.image.width}
              height={cranePayload.image.height}
              sizes="(max-width: 900px) 92vw, 54vw"
            />
          </div>
          <figcaption className={`label ${styles.chip}`}>{cranePayload.chip}</figcaption>
        </figure>
        <ul className={styles.payloadRows}>
          {cranePayload.rows.map((row) => (
            <li key={row.title} className={styles.payloadRow}>
              <h3 className={styles.payloadTitle}>{row.title}</h3>
              <p className="muted">{row.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
