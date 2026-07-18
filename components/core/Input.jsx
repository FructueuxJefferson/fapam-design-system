import React from "react";

/**
 * Input — text field with optional label, hint and error, plus leading/trailing adornments.
 */
export function Input({ label, hint, error, leading, trailing, size = "md", id, style, ...rest }) {
  const inputId = id || (label ? "in-" + label.replace(/\s+/g, "-").toLowerCase() : undefined);
  const h = size === "lg" ? 52 : size === "sm" ? 38 : 46;
  const borderColor = error ? "var(--color-danger)" : "var(--border-default)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--fs-body-sm)", color: "var(--text-strong)" }}>
          {label}
        </label>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          height: h,
          padding: "0 14px",
          background: "var(--white)",
          border: `1.5px solid ${borderColor}`,
          borderRadius: "var(--radius-md)",
          transition: "border-color var(--dur-fast), box-shadow var(--dur-fast)",
        }}
        onFocusCapture={(e) => {
          e.currentTarget.style.borderColor = error ? "var(--color-danger)" : "var(--green-600)";
          e.currentTarget.style.boxShadow = error ? "0 0 0 3px rgba(210,68,53,0.20)" : "var(--focus-ring)";
        }}
        onBlurCapture={(e) => {
          e.currentTarget.style.borderColor = borderColor;
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {leading && <span style={{ display: "flex", color: "var(--text-muted)" }}>{leading}</span>}
        <input
          id={inputId}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-body)",
            fontSize: "var(--fs-body)",
            color: "var(--text-strong)",
            minWidth: 0,
          }}
          {...rest}
        />
        {trailing && <span style={{ display: "flex", color: "var(--text-muted)" }}>{trailing}</span>}
      </div>
      {(hint || error) && (
        <span style={{ fontFamily: "var(--font-body)", fontSize: "var(--fs-caption)", color: error ? "var(--color-danger)" : "var(--text-muted)" }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
