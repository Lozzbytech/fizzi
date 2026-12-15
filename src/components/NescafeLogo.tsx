import { SVGProps } from "react";
import clsx from "clsx";

export function NescafeLogo({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="300"
      height="88"
      fill="none"
      viewBox="0 0 300 88"
      className={clsx("group", className)}
      aria-labelledby="nescafe-logo-title"
      {...props}
    >
      <title id="nescafe-logo-title">nescafé</title>
      <text
        x="4"
        y="66"
        fill="currentColor"
        fontWeight={900}
        fontSize="78"
        letterSpacing="-3"
        style={{ fontFamily: "var(--font-alpino), system-ui, sans-serif" }}
      >
        nescafé
      </text>
    </svg>
  );
}
