import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const alt = `${siteConfig.name} — AI-native design and development partner for startups and SMEs`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  /* Satori cannot read the woff2 that next/font serves the page, so the card
     carries its own static TTFs of the same family the site is set in. */
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/SchibstedGrotesk-Regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/SchibstedGrotesk-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #fdfdfe 0%, #f2f5fe 55%, #e6ebfd 100%)",
          padding: "72px 80px",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              background: "#2b55f5",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              color: "#0a1428",
              fontWeight: 700,
            }}
          >
            {siteConfig.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Schibsted Grotesk",
              fontWeight: 700,
              /* Sized to the grotesk, which sets much wider than the serif it
                 replaced: at 80 the headline overflowed the box and the gap
                 between the two spans on the second line collapsed. */
              fontSize: 66,
              lineHeight: 1.06,
              color: "#111310",
              letterSpacing: -2.1,
              maxWidth: 1040,
            }}
          >
            <div style={{ display: "flex" }}>AI-native design + development</div>
            <div style={{ display: "flex", gap: 18 }}>
              <span>partner for</span>
              <span style={{ color: "#2b55f5" }}>startups &amp; SMEs.</span>
            </div>
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              color: "#5b6478",
              maxWidth: 860,
            }}
          >
            Production-ready products in weeks — not quarters.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: 3,
            color: "#828b9e",
          }}
        >
          <div style={{ display: "flex" }}>STATUS: ACCEPTING PROJECTS</div>
          <div style={{ display: "flex" }}>{siteConfig.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Schibsted Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "Schibsted Grotesk", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
