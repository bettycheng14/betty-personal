import type { AnchorHTMLAttributes } from "react";

/**
 * Every link to another site goes through this: it always opens in a new tab,
 * drops the opener and referrer, and tells screen-reader users about the tab.
 * Use a plain <a> only for in-page (#…), internal (/…) and mailto: links.
 */
export default function ExternalLink({
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & { href: string }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
