import * as React from "react";

export interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `horizontal` = mark left of wordmark, `stacked` = mark above, `icon` = mark only. */
  layout?: "horizontal" | "stacked" | "icon";
  /** `dark` = dark text for light grounds (default), `light` = light text for dark grounds. */
  tone?: "dark" | "light";
  /** Show the "Ferme Agro Pastorale le Mérite" descriptor line. Default true. */
  showDescriptor?: boolean;
  /** Chick treatment used in the lockup. Default "geometric". */
  chickVariant?: "geometric" | "rounded" | "minimal";
  /** Base sizing unit in px (drives mark + type). Default 44. */
  size?: number;
  /** Descriptor text override. */
  descriptor?: string;
}

export function Logo(props: LogoProps): JSX.Element;
