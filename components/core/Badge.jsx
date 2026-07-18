import React from "react";

/**
 * Badge — small status / label pill. Use for stock status, quality marks,
 * bilingual tags, batch states, etc.
 */
export function Badge({ variant = "neutral", size = "md", dot = false, style, children, ...rest }) {
  const tones = {
    neutral: { bg: "var(--ink-100)", fg: "var(--ink-700)", dotc: "var(--ink-400)" },
    primary: { bg: "var(--green-100)", fg: "var(--green-800)", dotc: "var(--green-600)" },
    accent: { bg: "var(--gold-100)", fg: "var(--gold-900)", dotc: "var(--gold-600)" },
    success: { bg: "var(--green-100)", fg: "var(--green-800)", dotc: "var(--status-success)" },
    warning: { bg: "var(--gold-100)", fg: "var(--gold-900)", dotc: "var(--status-warning)" },
    danger: { bg: "var(--red-100)", fg: "var(--red-700)", dotc: "var(--status-danger)" },
    solid: { bg: "var(--green-700)", fg: "#fff", dotc: "var(--gold-400)" },
  };
  const t = tones[variant] || tones.neutral;
  const sm = size === "sm";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: sm ? 5 : 6,
        padding: sm ? "2px 8px" : "3px 11px",
        background: t.bg,
        color: t.fg,
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: sm ? "var(--fs-overline)" : "var(--fs-caption)",
        letterSpacing: "0.02em",
        borderRadius: "var(--radius-pill)",
        lineHeight: 1.4,
        whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {dot && <span style={{ width: sm ? 5 : 6, height: sm ? 5 : 6, borderRadius: "50%", background: t.dotc }} />}
      {children}
    </span>
  );
}
