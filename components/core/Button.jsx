import React from "react";

/**
 * Button — primary action element. Solid green primary, gold accent for
 * high-emphasis commerce CTAs, plus secondary / ghost / danger.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  iconLeft,
  iconRight,
  style,
  children,
  ...rest
}) {
  const sizes = {
    sm: { padding: "0 14px", height: 36, font: "var(--fs-body-sm)", gap: 7 },
    md: { padding: "0 20px", height: 44, font: "var(--fs-body)", gap: 9 },
    lg: { padding: "0 28px", height: 54, font: "var(--fs-body-lg)", gap: 10 },
  };
  const variants = {
    primary: { background: "var(--color-primary)", color: "var(--color-on-primary)", border: "1.5px solid var(--color-primary)" },
    accent: { background: "var(--color-accent)", color: "var(--color-on-accent)", border: "1.5px solid var(--color-accent)" },
    secondary: { background: "var(--white)", color: "var(--green-800)", border: "1.5px solid var(--border-strong)" },
    ghost: { background: "transparent", color: "var(--green-700)", border: "1.5px solid transparent" },
    danger: { background: "var(--color-danger)", color: "#fff", border: "1.5px solid var(--color-danger)" },
    inverse: { background: "var(--gold-500)", color: "var(--ink-950)", border: "1.5px solid var(--gold-500)" },
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  return (
    <button
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: s.gap,
        height: s.height,
        padding: s.padding,
        width: fullWidth ? "100%" : "auto",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: s.font,
        letterSpacing: "0.01em",
        borderRadius: "var(--radius-md)",
        cursor: "pointer",
        transition: "filter var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)",
        ...v,
        ...style,
      }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "translateY(1px)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.filter = "none";
      }}
      onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(0.94)")}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
