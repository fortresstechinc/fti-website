import Image from "next/image";
import { craneSpecs } from "@/content/crane";
import { SpecList } from "@/components/product/SpecList";
import styles from "./Crane.module.css";

export function CraneSpecs() {
  return (
    <section className={styles.specs} id="specs" aria-labelledby="specs-heading">
      <div className={styles.specsHead}>
        <h2 id="specs-heading" className="display-m">
          {craneSpecs.heading}
        </h2>
        <p className={`label ${styles.footnote}`}>{craneSpecs.footnote}</p>
      </div>
      <div className={styles.specsBody}>
        <SpecList specs={craneSpecs.rows.map((row) => ({ label: row.label, value: row.value }))} />
        <figure className={styles.topFigure}>
          <div className={styles.lightWell}>
            <Image
              className={styles.topImage}
              src={craneSpecs.image.src}
              alt={craneSpecs.image.alt}
              width={craneSpecs.image.width}
              height={craneSpecs.image.height}
              sizes="(max-width: 900px) 80vw, 32vw"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
