import Link from "next/link";
import { craneFit } from "@/content/crane";
import { Icon } from "@/components/icons";
import styles from "./Crane.module.css";

/** Zone sketch: LUMEN holds the mesh, CRANE carries coverage past the fixed ring. No distance figure. */
function ZoneDiagram() {
  return (
    <svg className={styles.zoneSvg} viewBox="0 0 640 420" role="img" aria-label="LUMEN connects the zone. CRANE extends coverage past the fixed sensors.">
      <circle cx="250" cy="214" r="148" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.5" />
      <circle cx="250" cy="214" r="92" fill="rgb(255 255 255 / 0.04)" stroke="rgb(255 255 255 / 0.28)" strokeWidth="1.5" />
      <circle cx="250" cy="214" r="8" fill="#fff" />
      <circle cx="188" cy="168" r="5" fill="rgb(255 255 255 / 0.7)" />
      <circle cx="312" cy="176" r="5" fill="rgb(255 255 255 / 0.7)" />
      <circle cx="206" cy="268" r="5" fill="rgb(255 255 255 / 0.7)" />
      <circle cx="304" cy="262" r="5" fill="rgb(255 255 255 / 0.7)" />
      <path d="M250 214 L188 168 M250 214 L312 176 M250 214 L206 268 M250 214 L304 262" stroke="rgb(255 255 255 / 0.28)" strokeWidth="1.2" />
      <path d="M392 168 C 448 132, 508 148, 548 196" fill="none" stroke="rgb(255 255 255 / 0.7)" strokeWidth="1.6" strokeDasharray="5 6" />
      <g transform="translate(548 196)">
        <circle r="16" fill="#0a0f16" stroke="#fff" strokeWidth="1.6" />
        <path d="M-8 0 H8 M0 -8 V8" stroke="#fff" strokeWidth="1.4" />
      </g>
      <text x="250" y="392" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="12" letterSpacing="1.6" fontFamily="ui-monospace, monospace">
        LUMEN CONNECTS
      </text>
      <text x="548" y="236" textAnchor="middle" fill="rgb(255 255 255 / 0.7)" fontSize="12" letterSpacing="1.6" fontFamily="ui-monospace, monospace">
        CRANE EXTENDS
      </text>
    </svg>
  );
}

export function CraneFit() {
  return (
    <section className={styles.fitWrap} aria-labelledby="fit-heading">
      <div className={styles.fitPanel}>
        <div className={styles.fitCopy}>
          <h2 id="fit-heading" className="display-m">
            {craneFit.heading}
          </h2>
          <p className={styles.fitBody}>{craneFit.body}</p>
          <h3 className={styles.scaleHeading}>{craneFit.scaleHeading}</h3>
          <p className={styles.fitBody}>{craneFit.scale}</p>
          <Link className={styles.lumenLink} href={craneFit.lumenHref}>
            <span className="label">{craneFit.lumenLink}</span>
            <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className={styles.zoneStage}>
          <ZoneDiagram />
        </div>
      </div>
    </section>
  );
}
