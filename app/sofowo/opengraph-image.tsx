import { ImageResponse } from "next/og"
import { SOFOWO_BRAND_PURPLE, SOFOWO_LOGO_SVG } from "@/lib/sofowo-logo"

// Share image for /sofowo: the official logo on the brand purple (#331A38, same as the app since TH1).

export const alt = "SoFoWo: songbook and setlists for worship teams. Free during the beta."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(SOFOWO_LOGO_SVG).toString("base64")}`

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "80px",
          background: SOFOWO_BRAND_PURPLE,
          color: "#ffffff",
        }}
      >
        {/* White ring so the purple logo stands out on the purple background */}
        <div
          style={{
            display: "flex",
            width: 340,
            height: 340,
            borderRadius: 999,
            border: "8px solid #ffffff",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_SRC} width={310} height={310} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 64 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>SoFoWo</div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 12, maxWidth: 620 }}>
            Songbook and setlists for worship teams
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 40,
              fontSize: 30,
              padding: "10px 24px",
              borderRadius: 999,
              border: "2px solid #ffffff",
              alignSelf: "flex-start",
            }}
          >
            Free during the beta
          </div>
        </div>
      </div>
    ),
    size,
  )
}
