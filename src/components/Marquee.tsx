const words = [
  "Architecture",
  "Interior Design",
  "Master Planning",
  "Project Management",
  "Consortium Consultancy",
];

export default function Marquee() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-8 font-serif text-5xl font-light italic md:text-7xl">{w}</span>
          <span className="text-2xl text-clay">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-ink/15 bg-paper py-8">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
