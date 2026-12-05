import { stats } from "@/content";
import { useDictionary } from "@/i18n";

export const Stats = () => {
  const dictionary = useDictionary();

  return (
    <section className="wrap pb-12 md:pb-[72px]">
      <dl className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="flex flex-col-reverse justify-end gap-1 rounded-[20px] bg-white p-5 md:gap-2 md:rounded-3xl md:p-8"
          >
            <dt className="text-muted text-sm leading-[1.35] md:text-[15px]">
              {dictionary.stats[stat.id]}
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
