import Link from "next/link";
import { Icon } from "@/components/icons";
import styles from "./LumenTrack.module.css";

const extensions = [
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
  {
    name: "CRANE",
    body: "A standalone utility quadcopter. It flies sensors, relay nodes, and kit into terrain and blind spots, extending LUMEN coverage where fixed sensors cannot reach.",
    href: "/crane",
    link: "See CRANE",
  },
] as const;

/** Track extensions shown only on /lumen: Anchor, Link, and CRANE. */
export function LumenTrack() {
  return (
    <section className={styles.section} aria-labelledby="track-extensions-heading">
      <div className={styles.head}>
        <h2 id="track-extensions-heading" className="display-m">
          Anchor, Link, and CRANE extend Track.
        </h2>
        <p className="lede muted">LUMEN connects the zone. These three carry that coverage further.</p>
      </div>
      <ul className={styles.grid}>
        {extensions.map((item) => (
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
    </section>
  );
}
