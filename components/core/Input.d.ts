import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Field label. */
  label?: string;
  /** Helper text under the field. */
  hint?: string;
  /** Error message (overrides hint, turns the field red). */
  error?: string;
  /** Leading adornment (icon, currency, flag). */
  leading?: React.ReactNode;
  /** Trailing adornment. */
  trailing?: React.ReactNode;
  /** `sm` 38 · `md` 46 · `lg` 52 px. */
  size?: "sm" | "md" | "lg";
}

export function Input(props: InputProps): JSX.Element;
