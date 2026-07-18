import React from "react";

/**
 * LanguageToggle — FR / EN segmented switch for the bilingual site.
 */
export function LanguageToggle({ value = "FR", options = ["FR", "EN"], onChange, size = "md", tone = "light", style, ...rest }) {
  const onDark = tone === "dark";
  const sm = size === "sm";
  return (
    <div
      role="tablist"
      style={{
        display: "inline-flex",
        padding: 3,
        gap: 2,
        background: onDark ? "rgba(255,255,255,0.10)" : "var(--ink-100)",
        border: onDark ? "1px solid var(--border-inverse)" : "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-pill)",
        ...style,
      }}
      {...rest}
    >
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            role="tab"
            aria-selected={active}
            onClick={() => onChange && onChange(opt)}
            style={{
              border: "none",
              cursor: "pointer",
              padding: sm ? "4px 12px" : "6px 16px",
              borderRadius: "var(--radius-pill)",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: sm ? "var(--fs-caption)" : "var(--fs-body-sm)",
              letterSpacing: "0.04em",
              background: active ? (onDark ? "var(--gold-500)" : "var(--green-700)") : "transparent",
              color: active ? (onDark ? "var(--ink-950)" : "#fff") : onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)",
              transition: "all var(--dur-fast) var(--ease-standard)",
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
