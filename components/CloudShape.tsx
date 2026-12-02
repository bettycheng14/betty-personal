/**
 * One original cloud, drawn only from ellipses on a flat rounded base
 * (PLAN.md section 6: no traced, stock or icon-set clouds, no outlines,
 * no gradients). Always decorative.
 *
 * variant: puff (tall, three bumps) · bank (long and low) · wisp (thin)
 * layer:   front uses the cloud colour, back the slightly darker shade
 */
type Variant = "puff" | "bank" | "wisp";

const SHAPES: Record<Variant, { viewBox: string; parts: React.ReactNode }> = {
  puff: {
    viewBox: "0 0 200 100",
    parts: (
      <>
        <rect x="10" y="62" width="180" height="38" rx="19" />
        <ellipse cx="62" cy="64" rx="40" ry="30" />
        <ellipse cx="108" cy="48" rx="46" ry="40" />
        <ellipse cx="152" cy="66" rx="34" ry="26" />
      </>
    ),
  },
  bank: {
    viewBox: "0 0 320 80",
    parts: (
      <>
        <rect x="6" y="50" width="308" height="30" rx="15" />
        <ellipse cx="52" cy="52" rx="40" ry="22" />
        <ellipse cx="112" cy="40" rx="46" ry="32" />
        <ellipse cx="178" cy="46" rx="42" ry="26" />
        <ellipse cx="238" cy="38" rx="44" ry="30" />
        <ellipse cx="290" cy="54" rx="28" ry="18" />
      </>
    ),
  },
  wisp: {
    viewBox: "0 0 180 44",
    parts: (
      <>
        <rect x="4" y="26" width="172" height="18" rx="9" />
        <ellipse cx="54" cy="28" rx="34" ry="14" />
        <ellipse cx="104" cy="22" rx="36" ry="18" />
        <ellipse cx="146" cy="30" rx="24" ry="11" />
      </>
    ),
  },
};

export default function CloudShape({
  variant = "puff",
  layer = "front",
  className = "",
}: {
  variant?: Variant;
  layer?: "front" | "back";
  className?: string;
}) {
  const { viewBox, parts } = SHAPES[variant];
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none ${layer === "front" ? "fill-cloud" : "fill-cloud-shade"} ${className}`}
    >
      {parts}
    </svg>
  );
}
