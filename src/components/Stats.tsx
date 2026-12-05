import { stats } from "@/content";

export const Stats = () => {
  return (
    <section className="wrap pb-12 md:pb-[72px]">
      <dl className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse justify-end gap-1 rounded-[20px] bg-white p-5 md:gap-2 md:rounded-3xl md:p-8"
          >
            <dt className="text-muted text-sm leading-[1.35] md:text-[15px]">
              {stat.label}
            </dt>
            <dd className="text-brand text-[32px] font-extrabold tracking-[-0.03em] md:text-[44px]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
