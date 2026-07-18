import React from "react";
import { ChickMark } from "./ChickMark.jsx";

/**
 * Logo — the primary FAPAM wordmark lockup (chick + "FAPAM" + optional descriptor).
 * `tone="light"` for dark backgrounds; `tone="dark"` (default) for light backgrounds.
 */
export function Logo({
  layout = "horizontal",
  tone = "dark",
  showDescriptor = true,
  chickVariant = "geometric",
  size = 44,
  descriptor = "Ferme Agro Pastorale le Mérite",
  style,
  ...rest
}) {
  const onDark = tone === "light";
  const wordColor = onDark ? "var(--text-on-dark)" : "var(--green-800)";
  const descColor = onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)";

  const word = (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: size * 0.86,
          letterSpacing: "-0.02em",
          color: wordColor,
          lineHeight: 0.92,
        }}
      >
        FAPAM
      </span>
      {showDescriptor && (
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 500,
            fontSize: Math.max(9, size * 0.205),
            letterSpacing: "0.02em",
            color: descColor,
            marginTop: size * 0.11,
          }}
        >
          {descriptor}
        </span>
      )}
    </div>
  );

  if (layout === "icon") {
    return <ChickMark variant={chickVariant} size={size} style={style} {...rest} />;
  }

  const stacked = layout === "stacked";
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: stacked ? "column" : "row",
        alignItems: "center",
        gap: stacked ? size * 0.18 : size * 0.34,
        ...style,
      }}
      {...rest}
    >
      <ChickMark variant={chickVariant} size={size * (stacked ? 1.35 : 1.12)} />
      <div style={{ textAlign: stacked ? "center" : "left" }}>{stacked ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: size * 0.86, letterSpacing: "-0.02em", color: wordColor }}>FAPAM</span>
          {showDescriptor && <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: Math.max(9, size * 0.205), letterSpacing: "0.02em", color: descColor, marginTop: size * 0.12 }}>{descriptor}</span>}
        </div>
      ) : word}</div>
    </div>
  );
}
