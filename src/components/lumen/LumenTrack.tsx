import Link from "next/link";
import { Icon } from "@/components/icons";
import styles from "./LumenTrack.module.css";

const hardware = [
  {
    name: "Anchor",
    body: "The edge C2 node that runs LUMEN at the site and starts the mesh.",
    href: "/anchor",
    link: "See Anchor",
  },
  {
    name: "Link",
    body: "Mesh relay nodes that extend the network the Anchor establishes.",
  },
] as const;

/** LUMEN hardware, then a separate CRANE callout. Shown only on /lumen. */
export function LumenTrack() {
  return (
    <section className={styles.section} aria-labelledby="lumen-hardware-heading">
      <div className={styles.head}>
        <h2 id="lumen-hardware-heading" className="display-m">
          Anchor and Link connect the zone.
        </h2>
        <p className="lede muted">LUMEN runs on two pieces of fixed hardware at the site.</p>
      </div>
      <ul className={styles.grid}>
        {hardware.map((item) => (
          <li key={item.name} className={styles.card}>
            <h3 className={styles.name}>{item.name}</h3>
            <p className="muted">{item.body}</p>
            {"href" in item ? (
              <Link className={styles.link} href={item.href}>
                <span className="label">{item.link}</span>
                <Icon name="arrow" size={16} />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>

      <aside className={styles.crane} aria-labelledby="crane-callout-heading">
        <p className={`label ${styles.eyebrow}`}>Extend the zone</p>
        <h2 id="crane-callout-heading" className="display-m">
          CRANE
        </h2>
        <p className={styles.craneBody}>
          Fixed sensors hit terrain and blind spots. CRANE is Fortress&apos;s standalone utility quadcopter. It flies sensors, relay nodes, and kit to where fixed coverage can&apos;t reach.
        </p>
        <Link className={styles.link} href="/crane">
          <span className="label">Explore CRANE</span>
          <Icon name="arrow" size={16} />
        </Link>
      </aside>
    </section>
  );
}
