import * as React from "react";

export interface MonogramProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tile size in px (square). Default 72. */
  size?: number;
  /** `fill` = green tile (default), `gold` = gold tile, `outline` = bordered/transparent. */
  variant?: "fill" | "gold" | "outline";
  /** Corner radius as a fraction of size (0 = square, 0.5 = circle). Default 0.24. */
  radius?: number;
}

export function Monogram(props: MonogramProps): JSX.Element;
