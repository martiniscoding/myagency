import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const alt = `${siteConfig.name} — AI-native design and development partner for startups and SMEs`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [display, sans] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/Inter-Regular.ttf")),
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
          fontFamily: "Inter",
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
              fontFamily: "Instrument Serif",
              fontSize: 86,
              lineHeight: 1.08,
              color: "#0a1428",
              letterSpacing: -2,
              maxWidth: 960,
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
        { name: "Instrument Serif", data: display, weight: 400, style: "normal" },
        { name: "Inter", data: sans, weight: 400, style: "normal" },
      ],
    },
  );
}
