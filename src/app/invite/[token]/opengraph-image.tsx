import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { headers } from "next/headers";
import { BRAND_CREAM, BRAND_PURPLE, MARK_DOT, MARK_RING } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { inviteStrings, resolveInviteLocale } from "@/i18n/invite";
import { cardName } from "@/lib/invite/card";
import { fetchInvitePreview } from "@/lib/invite/preview";

export const alt = "Orti";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (weight: number) => readFile(join(process.cwd(), `src/assets/fonts/PlusJakartaSans-${weight}.ttf`));

/**
 * Share card of an invite link. It shows the group name and nothing else about the group:
 * no member names, counts or amounts. Any failed preview gets the general card.
 */
export default async function Image({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const h = await headers();
  const locale = resolveInviteLocale(h.get("accept-language"));
  const s = inviteStrings[locale];
  const [result, medium, bold, extraBold] = await Promise.all([fetchInvitePreview(token), font(500), font(700), font(800)]);
  const ok = result.status === "ok";
  const name = cardName(ok ? result.preview.groupName : s.genericTitle);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: BRAND_PURPLE,
          color: BRAND_CREAM,
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 176,
            height: 176,
            borderRadius: 40,
            background: BRAND_PURPLE,
            boxShadow: "0 0 0 6px rgba(255,243,223,.22), 0 24px 60px rgba(30,5,70,.45)",
          }}
        >
          <svg width="176" height="176" viewBox="0 0 1024 1024">
            <path d={MARK_RING} fill="none" stroke={BRAND_CREAM} strokeWidth="100" strokeLinecap="round" />
            <circle {...MARK_DOT} fill={BRAND_CREAM} />
          </svg>
        </div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 30, fontWeight: 700, letterSpacing: "0.14em", opacity: 0.72 }}>
          {(ok ? s.cardLabel : s.mark).toLocaleUpperCase(locale)}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            maxWidth: 1040,
            marginTop: 14,
            fontSize: name.fontSize,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {name.text}
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 36, fontWeight: 500, opacity: 0.85 }}>
          {ok ? s.cardSub : s.cardFallbackSub}
        </div>
        <div style={{ display: "flex", position: "absolute", bottom: 34, right: 48, fontSize: 26, fontWeight: 700, opacity: 0.6 }}>
          {siteConfig.domain}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plus Jakarta Sans", data: medium, weight: 500 },
        { name: "Plus Jakarta Sans", data: bold, weight: 700 },
        { name: "Plus Jakarta Sans", data: extraBold, weight: 800 },
      ],
      headers: {
        // A failed lookup may be a passing problem: let the real card replace it soon.
        "Cache-Control": `public, max-age=${result.status === "error" ? 60 : 3600}`,
        Vary: "Accept-Language",
      },
    },
  );
}
