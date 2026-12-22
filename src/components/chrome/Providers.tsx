"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useLocalCanvas } from "@/components/three/Viewport";
import { useWebGL } from "@/components/three/webgl";
import { PageTop } from "./PageTop";

// The 3D layer loads after the page is interactive and never blocks first paint.
// Pages with no 3D (contact, and the Launch and Lunch booking page) don't mount
// it, so they never start a WebGL context; nor do touch screens, where each
// model draws into a canvas of its own (see Viewport).
const NO_3D = ["/contact", "/invitation", "/crane"];
const SceneHost = dynamic(() => import("@/components/three/SceneHost").then((m) => m.SceneHost), { ssr: false });

// Same-page links (#products, the rail rows) glide to their section through the
// smooth scroller, and still work when the address already carries that hash.
export function Providers({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const local = useLocalCanvas();
  const webgl = useWebGL();
  return (
    <>
      {reduce ? (
        <>
          <PageTop />
          {children}
        </>
      ) : (
        <ReactLenis root options={{ lerp: 0.11, wheelMultiplier: 0.95, anchors: { duration: 1.4 } }}>
          <PageTop />
          {children}
        </ReactLenis>
      )}
      {local === false && webgl === true && !NO_3D.includes(pathname) && <SceneHost />}
    </>
  );
}
