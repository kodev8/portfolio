import type { ReactNode } from "react";

export type IconKind =
  | "machine"
  | "database"
  | "job"
  | "nat"
  | "payment"
  | "truck"
  | "unknown"
  | "cloud"
  | "publisher"
  | "bucket"
  | "cache"
  | "internet"
  | "dot";

// Stroke shapes drawn around 0,0 in a 24px box, so they drop into any svg.
const SHAPES: Record<IconKind, ReactNode> = {
  machine: (
    <>
      <rect x="-11" y="-10" width="22" height="15" rx="2" />
      <path d="M0 5v5M-6 10h12M-4-5l3 3-3 3M2 1h4" />
    </>
  ),
  database: (
    <>
      <path d="M-9-7v14c0 5 18 5 18 0v-14M-9 0c0 5 18 5 18 0" />
      <ellipse cy="-7" rx="9" ry="3.5" />
    </>
  ),
  job: (
    <>
      <circle r="4" />
      <path d="M0-11v4M0 7v4M-11 0h4M7 0h4M-8-8l3 3M5 5l3 3M-8 8l3-3M5-5l3-3" />
    </>
  ),
  nat: <path d="M-10-4H9M4-9l5 5-5 5M10 5H-9M-4 0l-5 5 5 5" />,
  payment: (
    <>
      <rect x="-11" y="-8" width="22" height="16" rx="2" />
      <path d="M-11-3h22M-7 4h5" />
    </>
  ),
  truck: (
    <>
      <path d="M-11-6H3V5H-11zM3-2h5l3 4v3H3" />
      <circle cx="-6" cy="6" r="2.5" />
      <circle cx="6" cy="6" r="2.5" />
    </>
  ),
  unknown: <path d="M-5-5c0-7 10-7 10 0c0 4-5 4-5 8M0 8v1" />,
  cloud: <path d="M-7 7c-6 0-6-8 0-8c0-10 13-10 13-2c6 0 6 10 0 10z" />,
  publisher: (
    <>
      <rect x="-10" y="-9" width="20" height="18" rx="2" />
      <path d="M-6-4H6M-6 0H6M-6 4h7" />
    </>
  ),
  bucket: (
    <>
      <path d="M-9-7l3 16H6L9-7" />
      <ellipse cy="-7" rx="9" ry="3" />
    </>
  ),
  cache: <path d="M2-11l-8 12h6l-2 10 8-12H0z" />,
  internet: (
    <>
      <circle r="10" />
      <path d="M-10 0h20M0-10a14 14 0 0 1 0 20a14 14 0 0 1 0-20" />
    </>
  ),
  dot: <circle r="4" />,
};

/** The bare shape, for placing inside another svg. */
export const IconShape = ({ kind }: { kind: IconKind }) => (
  <g fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {SHAPES[kind]}
  </g>
);

export const NodeIcon = ({
  kind,
  className,
}: {
  kind: IconKind;
  className?: string;
}) => (
  <svg viewBox="-13 -13 26 26" stroke="currentColor" className={className} aria-hidden>
    <IconShape kind={kind} />
  </svg>
);
