import type { ReactNode } from "react";

/**
 * Remounts on every route change, so each page fades in instead of swapping
 * abruptly. Opacity only: a transform here would turn this wrapper into the
 * containing block for any position: fixed element inside the page.
 */
export default function Template({ children }: { readonly children: ReactNode }) {
  return <div className="t-page">{children}</div>;
}
