import type { PropsWithChildren, HTMLAttributes } from "react";

export default function GlassCard({
  children,
  className = "",
  ...rest
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div className={`glass ring-neon p-5 md:p-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}
