type Stat = { value: string; label: string };

export default function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="border-l border-line pl-5">
          <dt className="sr-only">{stat.label}</dt>
          <dd className="text-[30px] font-semibold tracking-tighter text-ink md:text-[36px]">
            {stat.value}
          </dd>
          <dd className="mt-1 text-[13px] leading-snug text-muted">{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}
