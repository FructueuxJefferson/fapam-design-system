import React from "react";

/**
 * ChickMark — the FAPAM day-old-chick symbol, rendered inline as SVG.
 * The gold body is legible on both light and dark grounds, so a single
 * asset covers positive + negative use. `minimal` is monotone (currentColor)
 * for favicons and small sizes.
 */
export function ChickMark({
  variant = "geometric",
  size = 48,
  color,
  style,
  title = "FAPAM",
  ...rest
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 128 128",
    role: "img",
    "aria-label": title,
    style,
    ...rest,
  };

  if (variant === "minimal") {
    return (
      <svg {...common} style={{ color: color || "var(--green-700)", ...style }}>
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M62 18 C80 18 93 31 93 48 C93 53 91 58 88 62 C97 67 102 77 102 88 C102 103 88 112 61 112 C36 112 23 102 23 84 C23 63 36 47 50 40 C48 36 47 31 47 27 C47 21 54 18 62 18 Z M88 44 L108 51 L88 58 Z M78 45 m -4.4 0 a 4.4 4.4 0 1 0 8.8 0 a 4.4 4.4 0 1 0 -8.8 0 Z"
        />
        <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M54 105 L54 122 L63 122" />
          <path d="M70 105 L70 122 L79 122" />
        </g>
      </svg>
    );
  }

  if (variant === "rounded") {
    return (
      <svg {...common}>
        <g stroke="#97650B" strokeWidth="5.5" strokeLinecap="round">
          <line x1="55" y1="100" x2="55" y2="118" />
          <line x1="55" y1="118" x2="64" y2="118" />
          <line x1="71" y1="100" x2="71" y2="118" />
          <line x1="71" y1="118" x2="80" y2="118" />
        </g>
        <path
          d="M63 16 C82 16 96 30 96 49 C96 55 94 60 91 65 C99 70 104 80 104 90 C104 104 90 114 62 114 C36 114 22 103 22 84 C22 62 34 46 48 38 C46 34 45 29 45 25 C45 19 53 16 63 16 Z"
          fill="#E6A417"
        />
        <path d="M60 8 C64 12 65 17 63 21 C61 17 58 15 55 15 C57 11 58 9 60 8 Z" fill="#E6A417" />
        <path d="M46 58 C58 60 70 70 74 86 C60 88 46 80 40 66 C41 62 43 59 46 58 Z" fill="#C98A12" />
        <path d="M95 46 L114 51 L95 58 Z" fill="#B87D10" />
        <circle cx="80" cy="46" r="4.4" fill="#14170F" />
      </svg>
    );
  }

  // geometric (default)
  return (
    <svg {...common}>
      <g stroke="#97650B" strokeWidth="5" strokeLinecap="round">
        <line x1="52" y1="99" x2="52" y2="117" />
        <line x1="52" y1="117" x2="61" y2="117" />
        <line x1="68" y1="99" x2="68" y2="117" />
        <line x1="68" y1="117" x2="77" y2="117" />
      </g>
      <circle cx="56" cy="72" r="35" fill="#E6A417" />
      <circle cx="89" cy="45" r="23" fill="#E6A417" />
      <circle cx="83" cy="20" r="5.5" fill="#E6A417" />
      <circle cx="94" cy="25" r="4.5" fill="#E6A417" />
      <path d="M40 62 A34 34 0 0 1 74 88 A46 46 0 0 1 40 62 Z" fill="#C98A12" opacity="0.9" />
      <path d="M109 39 L128 46 L109 53 Z" fill="#B87D10" />
      <circle cx="93" cy="43" r="4.6" fill="#14170F" />
    </svg>
  );
}
