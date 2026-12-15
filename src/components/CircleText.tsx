import clsx from "clsx";

type Props = {
  textColor?: string;
  backgroundColor?: string;
  className?: string;
};

export default function CircleText({
  textColor = "#3B2A22",
  backgroundColor = "#F6EEE1",
  className,
}: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 123 123"
      className={clsx("circle-text", className)}
      aria-labelledby="circle-text"
    >
      <title id="circle-text">Wake boldly. Start your day your way.</title>
      <defs>
        <path
          id="circle-text-path"
          d="M61.5 61.5 m -44 0 a 44 44 0 1 1 88 0 a 44 44 0 1 1 -88 0"
        />
      </defs>
      <path
        fill={backgroundColor}
        d="M122 61.5a61 61 0 11-122 0 61 61 0 01122 0z"
      ></path>
      <g
        className="animate-spin-slow"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <text
          fill={textColor}
          fontSize="9"
          fontWeight={800}
          letterSpacing="1.2"
          style={{ fontFamily: "var(--font-alpino), system-ui, sans-serif" }}
        >
          <textPath href="#circle-text-path" startOffset="0">
            WAKE BOLDLY • START YOUR DAY YOUR WAY •
          </textPath>
        </text>
      </g>
    </svg>
  );
}
