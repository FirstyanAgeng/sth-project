"use client";

import { useId } from "react";

/**
 * SmartTechHire logo: bold "SmartTechHire" text with a curved
 * purple-to-blue gradient line above. Inline SVG so it appears immediately
 * during page loading (no image request).
 * Use dark={true} on dark backgrounds for white text/line.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Logo(props: any) {
  const { className, dark, ...rest } = props ?? {};
  const id = useId().replace(/:/g, "");
  const textFill = dark ? "white" : "black";
  const gradientId = `logoLineGradient-${id}`;
  const gradientIdDark = `logoLineGradientDark-${id}`;
  return (
    <svg
      width="200"
      height="44"
      viewBox="0 0 200 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...rest}
    >
      <path
        d="M 38 14 Q 100 4 162 14"
        stroke={dark ? `url(#${gradientIdDark})` : `url(#${gradientId})`}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="38"
          y1="14"
          x2="162"
          y2="14"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#5245E5" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient
          id={gradientIdDark}
          x1="38"
          y1="14"
          x2="162"
          y2="14"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#93C5FD" />
        </linearGradient>
      </defs>
      <text
        x="100"
        y="36"
        textAnchor="middle"
        fill={textFill}
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="22"
      >
        SmartTechHire
      </text>
    </svg>
  );
}
