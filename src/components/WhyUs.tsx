import { reasons } from "@/content";
import { useDictionary } from "@/i18n";

export const WhyUs = () => {
  const { why } = useDictionary();

  return (
    <section id="about" className="bg-white pb-12 md:pt-2 md:pb-[72px]">
      <div className="wrap trio:grid-cols-3 trio:gap-6 grid gap-3">
        <h2 className="trio:col-span-full trio:pb-4 pb-2 text-[26px] font-extrabold tracking-[-0.03em] md:text-[40px]">
          {why.heading}
        </h2>
        {reasons.map((reason) => (
          <div
            key={reason.id}
            className="border-line trio:flex-col trio:gap-3 trio:rounded-3xl trio:p-8 flex items-start gap-3.5 rounded-[20px] border p-[18px]"
          >
            <div
              className={`trio:size-12 trio:rounded-2xl flex size-11 flex-none items-center justify-center rounded-[14px] ${reason.tone}`}
            >
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d={reason.iconPath} />
              </svg>
            </div>
            <div className="trio:gap-3 flex flex-col gap-1">
              <h3 className="trio:text-xl text-[17px] font-bold">
                {why.items[reason.id].title}
              </h3>
              <p className="text-muted trio:text-base trio:leading-[1.6] text-[15px] leading-normal">
                {why.items[reason.id].description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
