import { reasons } from "@/content";

export const WhyUs = () => {
  return (
    <section id="about" className="bg-white pb-12 md:pt-2 md:pb-[72px]">
      <div className="wrap nav:grid-cols-3 nav:gap-6 grid gap-3">
        <h2 className="nav:col-span-full nav:pb-4 pb-2 text-[26px] font-extrabold tracking-[-0.03em] md:text-[40px]">
          Why teams choose Attenco
        </h2>
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="border-line nav:flex-col nav:gap-3 nav:rounded-3xl nav:p-8 flex items-start gap-3.5 rounded-[20px] border p-[18px]"
          >
            <div
              className={`nav:size-12 nav:rounded-2xl flex size-11 flex-none items-center justify-center rounded-[14px] ${reason.tone}`}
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
            <div className="nav:gap-3 flex flex-col gap-1">
              <h3 className="nav:text-xl text-[17px] font-bold">
                {reason.title}
              </h3>
              <p className="text-muted nav:text-base nav:leading-[1.6] text-[15px] leading-normal">
                {reason.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
