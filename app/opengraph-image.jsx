import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Ismail Bouaichi, Full Stack Laravel & Next.js Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Preview card shown when the site is shared on LinkedIn, WhatsApp, X, etc.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/assets/the_best_one.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#000000",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 80,
            width: 760,
          }}
        >
          <div style={{ fontSize: 84, lineHeight: 1.05 }}>Ismail Bouaichi</div>
          <div style={{ fontSize: 38, marginTop: 28 }}>
            Full Stack Laravel &amp; Next.js Developer
          </div>
          <div style={{ fontSize: 30, marginTop: 16, color: "#555555" }}>
            SaaS, ERP and Odoo. Marrakech, remote.
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={src} width={389} height={580} style={{ marginTop: 50, marginRight: 40 }} />
      </div>
    ),
    size
  );
}
