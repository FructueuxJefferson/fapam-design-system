import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `elevated` (shadow, default), `outlined`, `soft` (green tint), `inverse` (dark green). */
  variant?: "elevated" | "outlined" | "soft" | "inverse";
  /** Inner padding scale. Default `lg`. */
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  /** Add a 3px gold top accent rule. */
  accentTop?: boolean;
}

export function Card(props: CardProps): JSX.Element;
