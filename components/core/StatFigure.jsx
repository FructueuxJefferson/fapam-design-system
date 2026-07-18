import React from "react";

/**
 * StatFigure — an industrial key figure (big number + unit + label).
 * Carries the "scale & rigour" message: 350 000 poussins / semaine, etc.
 */
export function StatFigure({ value, unit, label, tone = "dark", align = "left", style, ...rest }) {
  const onDark = tone === "light";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", gap: 4, textAlign: align, ...style }} {...rest}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "var(--fs-display-lg)",
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: onDark ? "var(--text-on-dark)" : "var(--green-800)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {value}
        </span>
        {unit && (
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-h4)", color: "var(--gold-500)" }}>{unit}</span>
        )}
      </div>
      {label && (
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 500,
            fontSize: "var(--fs-body-sm)",
            letterSpacing: "0.01em",
            color: onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)",
            maxWidth: 220,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
