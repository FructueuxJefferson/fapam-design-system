import React from "react";

/**
 * Card — surface container. `elevated` (shadow), `outlined` (border),
 * `inverse` (dark green) for feature/marketing blocks.
 */
export function Card({ variant = "elevated", padding = "lg", accentTop = false, style, children, ...rest }) {
  const pads = { none: 0, sm: "var(--space-4)", md: "var(--space-5)", lg: "var(--space-6)", xl: "var(--space-8)" };
  const variants = {
    elevated: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-md)", color: "var(--text-body)" },
    outlined: { background: "var(--surface-card)", border: "1px solid var(--border-default)", boxShadow: "none", color: "var(--text-body)" },
    soft: { background: "var(--green-050)", border: "1px solid var(--green-100)", boxShadow: "none", color: "var(--text-body)" },
    inverse: { background: "var(--surface-inverse)", border: "1px solid var(--border-inverse)", boxShadow: "var(--shadow-lg)", color: "var(--text-on-dark)" },
  };
  const v = variants[variant] || variants.elevated;
  return (
    <div
      style={{
        borderRadius: "var(--radius-card)",
        padding: pads[padding] ?? pads.lg,
        borderTop: accentTop ? "3px solid var(--gold-500)" : v.border,
        overflow: "hidden",
        ...v,
        ...(accentTop ? { borderTopLeftRadius: "var(--radius-card)", borderTopRightRadius: "var(--radius-card)" } : null),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
