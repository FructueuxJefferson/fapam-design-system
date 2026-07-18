import * as React from "react";

export interface ChickMarkProps extends React.SVGProps<SVGSVGElement> {
  /** Symbol treatment. `geometric` = clean circles (primary), `rounded` = warmer illustrated, `minimal` = monotone glyph for small sizes/favicons. */
  variant?: "geometric" | "rounded" | "minimal";
  /** Pixel size (width = height). Default 48. */
  size?: number;
  /** Only used by `minimal` — sets the monotone color (defaults to brand green). */
  color?: string;
  /** Accessible label. Default "FAPAM". */
  title?: string;
}

export function ChickMark(props: ChickMarkProps): JSX.Element;
