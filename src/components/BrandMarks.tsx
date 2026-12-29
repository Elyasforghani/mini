import type { SVGProps } from "react";

export function NextOfficeLogo({
  className = "w-[170px] h-auto",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 220 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Elyas"
      {...props}
    >
      <defs>
        <pattern
          id="nx-hatch"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="10" height="10" fill="#4d5854" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="10"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <line
            x1="0"
            y1="0"
            x2="10"
            y2="0"
            stroke="#ffffff"
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <text
        x="108"
        y="35"
        textAnchor="middle"
        fill="url(#nx-hatch)"
        fontSize="41"
        fontWeight="700"
        letterSpacing="7"
        style={{ fontFamily: "var(--font-cabin), Candara, Arial, sans-serif" }}
      >
        elyas
      </text>
      <circle cx="176" cy="31" r="3.6" fill="#e11d2e" />
      <text
        x="148"
        y="50"
        textAnchor="middle"
        fill="#e11d2e"
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="4.5"
        style={{ fontFamily: "var(--font-cabin), Candara, Arial, sans-serif" }}
      >
        studio
      </text>
    </svg>
  );
}

export function EmblemMark({
  className = "w-12 h-12",
  color = "#4d5854",
  light = false,
  ...props
}: SVGProps<SVGSVGElement> & { color?: string; light?: boolean }) {
  const strokeColor = light
    ? "rgba(255,255,255,0.4)"
    : "rgba(255,255,255,0.28)";
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Elyas emblem"
      {...props}
    >
      <defs>
        <pattern
          id={light ? "nx-emblem-light" : "nx-emblem-dark"}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="8" height="8" fill={color} />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="0"
            x2="8"
            y2="0"
            stroke={strokeColor}
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <path
        d="M15 14H36C46.5 14 54 21.6 54 32C54 42.4 46.5 50 35 50C24 50 16 42.5 16 32.5V29H44C43.2 24.4 39.8 21.5 34.5 21.5H15V14ZM25 36C25.8 40.4 29.6 42.8 34.8 42.8C40 42.8 43.4 40.4 44.3 36H25Z"
        fill={`url(#${light ? "nx-emblem-light" : "nx-emblem-dark"})`}
      />
      <circle cx="15" cy="17.75" r="3.5" fill="#e11d2e" />
    </svg>
  );
}

export function TaperedDivider({ className = "" }: { className?: string }) {
  return <div className={`nx-v-line ${className}`} aria-hidden="true" />;
}
