import * as React from "react";

export interface CrestProps extends React.SVGProps<SVGSVGElement> {
  /** Width in px (height scales 1.16×). Default 200. */
  size?: number;
  /** `solid` = filled green shield (default), `outline` = line-only for stamps/watermarks. */
  variant?: "solid" | "outline";
  /** Chick treatment inside the shield. Default "geometric". */
  chickVariant?: "geometric" | "rounded" | "minimal";
}

export function Crest(props: CrestProps): JSX.Element;
