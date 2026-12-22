import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { craneMeta } from "@/content/crane";

export const alt = "CRANE utility quadcopter. Extend the zone.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "src/assets/fonts");

export default async function Image() {
  const [newsreader, geist, logo, hero] = await Promise.all([
    readFile(join(fontDir, "Newsreader-300.ttf")),
    readFile(join(fontDir, "Geist-400.ttf")),
    readFile(join(process.cwd(), "public/brand/fti-black.png")),
    readFile(join(process.cwd(), "public/media/crane/crane-hero.png")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#e4ebf0",
          color: "#0d1117",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 620,
            height: "100%",
            padding: "56px 48px 56px 64px",
          }}
        >
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={80} height={68} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Geist",
                fontSize: 18,
                letterSpacing: 2,
                color: "rgba(13,17,23,0.62)",
              }}
            >
              CRANE
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Newsreader",
                fontWeight: 300,
                fontSize: 72,
                lineHeight: 1.02,
                letterSpacing: -1,
                marginTop: 16,
              }}
            >
              Extend the zone.
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Geist",
                fontSize: 24,
                lineHeight: 1.35,
                color: "rgba(13,17,23,0.62)",
                marginTop: 20,
                maxWidth: 480,
              }}
            >
              {craneMeta.description}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Geist",
              fontSize: 18,
              letterSpacing: 2,
              color: "rgba(13,17,23,0.62)",
            }}
          >
            FORTRESS TECHNOLOGIES
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 580,
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img src={`data:image/png;base64,${hero.toString("base64")}`} width={540} height={338} alt="" />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreader, weight: 300, style: "normal" },
        { name: "Geist", data: geist, weight: 400, style: "normal" },
      ],
    },
  );
}
