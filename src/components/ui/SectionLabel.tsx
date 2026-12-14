export default function SectionLabel({
  index,
  children,
  light = false,
}: {
  index: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-4 text-xs uppercase tracking-[0.3em] ${
        light ? "text-paper/60" : "text-stone"
      }`}
    >
      <span className={`font-serif text-sm normal-case tracking-normal ${light ? "text-clay-light" : "text-clay-deep"}`}>({index})</span>
      <span className={`h-px w-10 ${light ? "bg-paper/30" : "bg-ink/20"}`} />
      {children}
    </p>
  );
}
