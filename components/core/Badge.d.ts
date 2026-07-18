import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Tone. Default `neutral`. */
  variant?: "neutral" | "primary" | "accent" | "success" | "warning" | "danger" | "solid";
  /** `sm` or `md` (default). */
  size?: "sm" | "md";
  /** Show a leading status dot. */
  dot?: boolean;
}

export function Badge(props: BadgeProps): JSX.Element;
