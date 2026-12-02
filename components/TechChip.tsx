import { typeOf, type TechType } from "@/lib/tech";

/** One small line icon per tech type. Decorative: the label carries the meaning. */
export function TypeIcon({ type, className = "size-3.5" }: { type: TechType; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: `shrink-0 ${className}`,
    "aria-hidden": true,
  };
  switch (type) {
    case "lang": // </>
      return (
        <svg {...common}>
          <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      );
    case "framework": // stacked layers
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      );
    case "data": // database
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5.5" rx="8" ry="3" />
          <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
          <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        </svg>
      );
    case "api": // plug
      return (
        <svg {...common}>
          <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4" />
        </svg>
      );
    case "devops": // cloud
      return (
        <svg {...common}>
          <path d="M7 19h10.5a4.5 4.5 0 0 0 .4-9 6 6 0 0 0-11.6 1.5A3.8 3.8 0 0 0 7 19z" />
        </svg>
      );
    case "test": // flask
      return (
        <svg {...common}>
          <path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3M7.5 15h9" />
        </svg>
      );
  }
}

/** A tech tag coloured and iconed by its type (lib/tech.ts). Unknown tags stay neutral. */
export default function TechChip({ name, size = "sm", icon = true }: { name: string; size?: "sm" | "md"; icon?: boolean }) {
  const type = typeOf(name);
  return (
    <li
      data-tech={type ?? "none"}
      className={`inline-flex items-center gap-1 rounded-full border font-mono ${
        size === "md" ? "px-2.5 py-1 text-[13px]" : "px-2 py-0.5 text-xs"
      }`}
    >
      {type && icon && <TypeIcon type={type} className={size === "md" ? "size-3.5" : "size-3"} />}
      {name}
    </li>
  );
}
