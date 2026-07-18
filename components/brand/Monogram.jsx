import React from "react";
import { ChickMark } from "./ChickMark.jsx";

/**
 * Monogram — compact "F" + chick lockup for app icons, favicons and avatars.
 * `fill` = solid green tile (default), `gold` = gold tile, `outline` = bordered.
 */
export function Monogram({ size = 72, variant = "fill", radius = 0.24, style, ...rest }) {
  const r = size * radius;
  const palettes = {
    fill: { bg: "var(--green-800)", letter: "var(--gold-400)", chick: "geometric" },
    gold: { bg: "var(--gold-500)", letter: "var(--green-900)", chick: "geometric" },
    outline: { bg: "transparent", letter: "var(--green-800)", chick: "geometric", border: "2px solid var(--green-800)" },
  };
  const p = palettes[variant] || palettes.fill;

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: r,
        background: p.bg,
        border: p.border || "none",
        overflow: "hidden",
        display: "grid",
        placeItems: "center",
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: size * 0.72,
          color: p.letter,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          marginLeft: -size * 0.06,
          marginTop: -size * 0.02,
        }}
      >
        F
      </span>
      <div style={{ position: "absolute", right: size * 0.11, bottom: size * 0.12 }}>
        <ChickMark variant="geometric" size={size * 0.42} />
      </div>
    </div>
  );
}
