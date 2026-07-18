import * as React from "react";

export interface StatFigureProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The number, pre-formatted (e.g. "350 000"). */
  value: React.ReactNode;
  /** Unit / suffix in gold (e.g. "/ sem."). */
  unit?: React.ReactNode;
  /** Supporting label under the figure. */
  label?: React.ReactNode;
  /** `dark` = green number for light grounds (default), `light` = for dark grounds. */
  tone?: "dark" | "light";
  /** `left` (default) or `center`. */
  align?: "left" | "center";
}

/**
 * @startingPoint section="Content" subtitle="Industrial key-figure block" viewport="700x160"
 */
export function StatFigure(props: StatFigureProps): JSX.Element;
