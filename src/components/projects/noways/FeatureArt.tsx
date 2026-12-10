import type { ReactNode } from "react";
import { COLORS } from "./diagram";
import type { FeatureId } from "../../../types";

const ART: Record<FeatureId, ReactNode> = {
  reachability: (
    <>
      <rect x="74" y="6" width="108" height="72" rx="10" stroke={COLORS.line} />
      <path d="M34 42H92L148 24" stroke={COLORS.good} strokeWidth="3" />
      <path
        d="M92 42L148 62M148 62H220"
        stroke={COLORS.bad}
        strokeWidth="3"
        strokeDasharray="5 5"
      />
      <g fill={COLORS.ground} stroke={COLORS.good} strokeWidth="2.5">
        <circle cx="30" cy="42" r="11" />
        <circle cx="92" cy="42" r="7" />
        <circle cx="148" cy="24" r="11" />
      </g>
      <circle cx="148" cy="62" r="11" fill={COLORS.bad} />
      <path d="M144 58l8 8m0-8l-8 8" stroke="#2a0805" strokeWidth="2.5" />
      <circle
        cx="224"
        cy="62"
        r="11"
        fill={COLORS.ground}
        stroke={COLORS.quiet}
        strokeWidth="2.5"
      />
    </>
  ),
  traffic: (
    <>
      <path
        d="M8 10H70M8 26H58M8 42H76M8 58H62M8 74H72"
        stroke={COLORS.quiet}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M86 10C112 10 112 24 136 24M86 26C112 26 112 24 136 24H196"
        stroke={COLORS.good}
        strokeWidth="3"
      />
      <path
        d="M86 42C112 42 112 60 136 60M86 58C112 58 112 60 136 60M86 74C112 74 112 60 136 60H196"
        stroke={COLORS.bad}
        strokeWidth="3"
      />
      <rect
        x="198"
        y="10"
        width="54"
        height="28"
        rx="7"
        stroke={COLORS.good}
        strokeWidth="2.5"
      />
      <rect
        x="198"
        y="46"
        width="54"
        height="28"
        rx="7"
        stroke={COLORS.bad}
        strokeWidth="2.5"
        strokeDasharray="5 4"
      />
    </>
  ),
  mapping: (
    <>
      <path
        d="M60 14C120 14 130 24 186 24M60 42C120 42 130 24 186 24"
        stroke={COLORS.good}
        strokeWidth="3"
      />
      <path
        d="M60 70C120 70 130 62 186 62"
        stroke={COLORS.review}
        strokeWidth="3"
        strokeDasharray="5 5"
      />
      <g fill={COLORS.ground} stroke={COLORS.quiet} strokeWidth="2.5">
        <rect x="14" y="4" width="46" height="20" rx="5" />
        <rect x="14" y="32" width="46" height="20" rx="5" />
        <rect x="14" y="60" width="46" height="20" rx="5" />
      </g>
      <g stroke={COLORS.good} strokeWidth="2.5">
        <rect x="186" y="10" width="62" height="28" rx="8" />
        <rect x="186" y="48" width="62" height="28" rx="8" />
      </g>
    </>
  ),
};

const FeatureArt = ({ feature }: { feature: FeatureId }) => (
  <svg
    viewBox="0 0 260 84"
    fill="none"
    className="mb-2 hidden h-[84px] w-full sm:block"
    aria-hidden
  >
    {ART[feature]}
  </svg>
);

export default FeatureArt;
