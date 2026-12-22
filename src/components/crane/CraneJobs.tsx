import Image from "next/image";
import { craneJobs } from "@/content/crane";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Crane.module.css";

export function CraneJobs() {
  return (
    <section className={styles.section} aria-labelledby="jobs-heading">
      <div className={styles.sectionHead}>
        <h2 id="jobs-heading" className="display-m">
          {craneJobs.heading}
        </h2>
        <p className="lede muted">{craneJobs.body}</p>
      </div>
      <ul className={styles.jobGrid}>
        {craneJobs.jobs.map((job, i) => (
          <Reveal key={job.title} as="li" delay={i * 0.08} className={styles.job}>
            <h3 className={styles.jobTitle}>{job.title}</h3>
            <p className="muted">{job.body}</p>
          </Reveal>
        ))}
      </ul>
      <div className={styles.fieldRow}>
        <p className={`lede ${styles.support}`}>{craneJobs.support}</p>
        <figure className={styles.fieldFigure}>
          <div className={styles.fieldFrame}>
            <Image
              className={styles.fieldImage}
              src={craneJobs.field.src}
              alt={craneJobs.field.alt}
              width={craneJobs.field.width}
              height={craneJobs.field.height}
              sizes="(max-width: 900px) 92vw, 46vw"
            />
          </div>
          <figcaption className={`label ${styles.caption}`}>{craneJobs.field.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
