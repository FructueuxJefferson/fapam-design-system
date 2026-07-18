import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` (green), `accent` (gold CTA), `secondary` (outline), `ghost`, `danger`, `inverse` (gold on dark). */
  variant?: "primary" | "accent" | "secondary" | "ghost" | "danger" | "inverse";
  /** `sm` 36px · `md` 44px · `lg` 54px. Default md. */
  size?: "sm" | "md" | "lg";
  /** Stretch to container width. */
  fullWidth?: boolean;
  /** Node rendered before the label. */
  iconLeft?: React.ReactNode;
  /** Node rendered after the label. */
  iconRight?: React.ReactNode;
}

/**
 * @startingPoint section="Actions" subtitle="Primary, accent, secondary & ghost buttons" viewport="700x200"
 */
export function Button(props: ButtonProps): JSX.Element;
