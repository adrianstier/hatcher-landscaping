import type { ReactNode } from "react";

// Content is visible in server HTML, including without JavaScript or reduced motion.
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  scale?: boolean;
}) {
  return <div className={className}>{children}</div>;
}
