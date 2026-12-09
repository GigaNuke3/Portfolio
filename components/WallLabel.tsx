type Size = "lg" | "md" | "sm";

// The museum's one label: every work, record, specimen and notice is captioned the same way.
// Its type lives here only, one set per size.
const TYPE: Record<Size, { number: string; title: string; meta: string; body: string }> = {
  lg: { number: "text-xs", title: "text-4xl sm:text-5xl", meta: "text-xs", body: "mt-4 text-base" },
  md: { number: "text-[11px]", title: "text-2xl sm:text-3xl", meta: "text-[11px]", body: "mt-3 text-sm" },
  sm: { number: "text-[10px]", title: "text-lg", meta: "text-[10px]", body: "mt-2 text-xs" },
};

export default function WallLabel({
  number,
  title,
  object,
  medium,
  size = "md",
  as: Title = "h3",
  children,
  className = "",
}: {
  number?: string;
  title: React.ReactNode;
  object?: React.ReactNode;
  medium?: string;
  size?: Size;
  as?: "h2" | "h3" | "h4" | "span";
  children?: React.ReactNode;
  className?: string;
}) {
  const t = TYPE[size];
  // As a span it holds only spans, so it can caption the inside of a button.
  const Box = Title === "span" ? "span" : "div";
  const Line = Title === "span" ? "span" : "p";
  return (
    <Box data-wall-label className={`@container block ${className}`}>
      {/* the number sits above the title in a narrow label (phones, panels, hover labels), on its line from 24rem */}
      <Box className="flex flex-col gap-1 @sm:flex-row @sm:items-baseline @sm:gap-4">
        {number && <span className={`block shrink-0 font-mono uppercase tracking-[0.3em] text-ink/60 ${t.number}`}>{number}</span>}
        <Title className={`block min-w-0 break-words font-display uppercase leading-none tracking-tight ${t.title}`}>{title}</Title>
      </Box>
      {object && <Line className={`mt-2 block font-mono uppercase tracking-[0.2em] ${t.meta}`}>{object}</Line>}
      {medium && <Line className={`mt-1 block font-mono uppercase tracking-[0.2em] text-ink/60 ${t.meta}`}>Medium · {medium}</Line>}
      {children && <Box className={`block max-w-[48ch] leading-relaxed ${t.body}`}>{children}</Box>}
    </Box>
  );
}
