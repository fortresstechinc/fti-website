/** CRANE copy. Kept out of `products` so /crane stays off CloseTheLoop and the shared product template. */

export const craneBriefingUrl = "https://call.fortress-tech.com/discovery";

export const craneMeta = {
  title: "CRANE Utility Quadcopter | Fortress Technologies Inc.",
  description:
    "CRANE is Fortress's utility quadcopter. It carries sensors, relay nodes, and kit to where the mission needs them, extending coverage where fixed sensors can't reach.",
} as const;

export const craneHero = {
  name: "CRANE",
  eyebrow: "CRANE · Carry, Reconnaissance, And Network Extension",
  expansion: "Carry, Reconnaissance, And Network Extension",
  headline: "Extend the zone.",
  subhead: "CRANE is Fortress's utility quadcopter. It carries sensors, relay nodes, and kit to where the mission needs them.",
  hook: "Fixed sensors cover what they can see. Ridges, treelines, and substation blind spots leave gaps. CRANE flies a sensor or relay node into those gaps and brings the coverage with it.",
  primaryCta: "Request a briefing",
  secondaryCta: "See specs and payload architecture",
  image: {
    src: "/media/crane/crane-hero.png",
    width: 1134,
    height: 710,
    alt: "CRANE utility quadcopter, front three-quarter view.",
  },
} as const;

export const craneJobs = {
  heading: "Carry. Reconnoiter. Extend the network.",
  body: "The CRANE name covers its three jobs.",
  jobs: [
    { title: "Carry", body: "CRANE hauls kit to where the mission needs it, including training kit." },
    { title: "Reconnaissance", body: "CRANE carries cameras and observation payloads." },
    { title: "Network extension", body: "CRANE carries relay nodes that tie systems together and extend network coverage." },
  ],
  support: "Payload mounts swap on a standard accessory rail, so one airframe takes a different payload for each mission.",
  field: {
    src: "/media/crane/crane-field.jpg",
    width: 740,
    height: 570,
    alt: "CRANE on the ground before takeoff.",
    caption: "ON THE FIELD · CRANE on the ground before takeoff",
  },
} as const;

export const craneFit = {
  heading: "Job 2 in the zone: Extend the zone.",
  body: "Fortress delivers a 10 km zone of dome protection that scales with the mission. LUMEN connects the zone. CRANE extends it. CRANE flies sensors, relay nodes, or kit to where fixed coverage cannot reach, such as ridges, treelines, and substation blind spots, so the zone stays intact across real terrain.",
  scaleHeading: "Why the zone scales",
  scale:
    "Any single sensor hits a range ceiling on its own. LUMEN links them into one mesh, giving you a 10 km baseline zone that scales out as you add LUMEN Link nodes, partner sensors, and CRANE relays.",
  lumenLink: "How LUMEN connects the zone",
  lumenHref: "/lumen",
} as const;

export const craneSites = {
  heading: "Built for the field and the fixed site.",
  cards: [
    {
      kicker: "Defense and military",
      title: "Forward units and base perimeters.",
      body: "Terrain blocks line of sight. CRANE puts a sensor or relay on the far side of a ridge or above a treeline, and the unit keeps eyes on ground its fixed coverage misses.",
    },
    {
      kicker: "Commercial and infrastructure",
      title: "Energy, utility, and fixed high-value sites.",
      body: "Substations and large perimeters have blind spots that fixed cameras and sensors don't cover. CRANE carries a sensor or relay into those gaps, and the data feeds the site's existing monitoring.",
    },
  ],
} as const;

export const cranePayload = {
  heading: "One airframe, a new payload for each mission.",
  body: "CRANE carries payloads on a standard accessory rail mounted under the airframe. Swap the payload, and the same aircraft is ready for the next mission.",
  chip: "PAYLOAD MOUNT · STANDARD ACCESSORY RAIL",
  rows: [
    { title: "Sensor payloads", body: "Cameras and observation sensors." },
    { title: "Relay nodes", body: "Network relays that extend coverage." },
    { title: "Kit", body: "Mission kit, including training kit." },
  ],
  image: {
    src: "/media/crane/crane-front.png",
    width: 1226,
    height: 586,
    alt: "CRANE front elevation, showing the underside payload mount.",
  },
} as const;

export const craneSpecs = {
  heading: "Specifications",
  footnote: "Specifications are subject to flight-test validation.",
  rows: [
    { label: "Aircraft weight", value: "TBD" },
    { label: "Dimensions", value: "TBD" },
    { label: "Payload carry", value: "5 lb" },
    { label: "Speed", value: "~90 mph" },
    { label: "Range", value: "TBD" },
    { label: "Flight time", value: "38 min unloaded / 20 min with 5 lb payload" },
    { label: "Flight setup", value: "FPV" },
    { label: "Payload mount", value: "Standard accessory rail" },
  ],
  image: {
    src: "/media/crane/crane-top.png",
    width: 935,
    height: 924,
    alt: "CRANE top-down view of the airframe.",
  },
} as const;

export const craneClose = {
  track: "CRANE extends Track. It flies the sensor or relay your mission needs to the spot your fixed coverage can't reach, and the same airframe is ready for the next mission with a new payload.",
  heading: "See where CRANE fits your site.",
  cta: "Book a briefing",
  phone: { display: "+1 435-383-4441", href: "tel:+14353834441" },
} as const;
