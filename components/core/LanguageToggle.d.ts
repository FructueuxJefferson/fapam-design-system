import * as React from "react";

export interface LanguageToggleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Active option. Default "FR". */
  value?: string;
  /** Options. Default ["FR", "EN"]. */
  options?: string[];
  /** Change handler. */
  onChange?: (value: string) => void;
  /** `sm` or `md` (default). */
  size?: "sm" | "md";
  /** `light` (default) or `dark` for dark headers. */
  tone?: "light" | "dark";
}

export function LanguageToggle(props: LanguageToggleProps): JSX.Element;
