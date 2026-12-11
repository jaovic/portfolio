import { ImageResponse } from "next/og";
import { NAME, metrics, profile } from "@/data/content";

export const alt = `${NAME} — ${profile.role.pt}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de prévia usada quando o link é compartilhado (LinkedIn, WhatsApp, X). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#07080a",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, rgba(52,211,153,0.22), transparent 55%)",
          color: "#f2f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#34d399",
              color: "#04130d",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            JV
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#9aa3ad" }}>
            {NAME} · {profile.role.pt}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: 1000,
          }}
        >
          {profile.headline.pt}
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#34d399" }}>
          <div style={{ display: "flex" }}>{profile.focus.pt}</div>
          <div style={{ display: "flex", color: "#9aa3ad" }}>·</div>
          <div style={{ display: "flex", color: "#9aa3ad" }}>
            {metrics[0].value.pt} {metrics[0].label.pt}
          </div>
        </div>
      </div>
    ),
    size
  );
}
