import React from "react";
import { ChickMark } from "./ChickMark.jsx";

/**
 * Crest — the FAPAM emblem / écusson. A modern shield (not ornate heraldry):
 * arced descriptor, central chick, "LE MÉRITE" band, and a Togo / year line.
 */
export function Crest({ size = 200, variant = "solid", chickVariant = "geometric", style, ...rest }) {
  const w = size;
  const h = size * 1.16;
  const solid = variant === "solid";
  const shieldFill = solid ? "var(--green-800)" : "transparent";
  const stroke = solid ? "var(--gold-500)" : "var(--green-800)";
  const ink = solid ? "var(--text-on-dark)" : "var(--green-800)";
  const inkSoft = solid ? "var(--gold-300)" : "var(--gold-600)";

  return (
    <svg viewBox="0 0 200 232" width={w} height={h} style={style} role="img" aria-label="FAPAM emblem" {...rest}>
      <defs>
        <path id="fapam-top-arc" d="M40 78 A62 58 0 0 1 160 78" fill="none" />
        <path id="fapam-bot-arc" d="M46 176 Q100 210 154 176" fill="none" />
      </defs>

      {/* shield */}
      <path
        d="M26 18 H174 a6 6 0 0 1 6 6 V120 C180 164 146 196 100 214 C54 196 20 164 20 120 V24 a6 6 0 0 1 6-6 Z"
        fill={shieldFill}
        stroke={stroke}
        strokeWidth="3"
      />
      {/* inner keyline */}
      <path
        d="M34 26 H166 a4 4 0 0 1 4 4 V119 C170 157 140 186 100 202 C60 186 30 157 30 119 V30 a4 4 0 0 1 4-4 Z"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        opacity="0.5"
      />

      {/* top arced descriptor */}
      <text fill={inkSoft} style={{ fontFamily: "var(--font-body)", fontWeight: 600, letterSpacing: "0.18em" }} fontSize="10">
        <textPath href="#fapam-top-arc" startOffset="50%" textAnchor="middle">
          FERME AGRO PASTORALE
        </textPath>
      </text>

      {/* central chick */}
      <g transform="translate(60,61) scale(0.62)">
        <ChickMark variant={chickVariant} size={128} />
      </g>

      {/* Le Mérite band */}
      <line x1="52" y1="158" x2="148" y2="158" stroke={stroke} strokeWidth="1" opacity="0.55" />
      <text x="100" y="152" fill={ink} textAnchor="middle" style={{ fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "0.04em" }} fontSize="15">
        LE MÉRITE
      </text>

      {/* bottom arced line */}
      <text fill={inkSoft} style={{ fontFamily: "var(--font-mono)", fontWeight: 500, letterSpacing: "0.14em" }} fontSize="9">
        <textPath href="#fapam-bot-arc" startOffset="50%" textAnchor="middle">
          TOGO
        </textPath>
      </text>
    </svg>
  );
}
