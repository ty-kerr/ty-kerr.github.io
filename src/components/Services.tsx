import Image from "next/image";

import { services } from "@/content";
import { useDictionary } from "@/i18n";

export const Services = () => {
  const { services: text } = useDictionary();

  return (
    <section
      id="services"
      className="rounded-t-[32px] bg-white py-12 md:rounded-t-[48px] md:py-[72px]"
    >
      <div className="wrap flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-3 md:items-center md:gap-3.5 md:text-center">
          <span className="bg-mist text-brand self-start rounded-full px-3.5 py-2 text-[13px] font-semibold md:self-center md:px-[18px] md:py-2.5 md:text-sm">
            {text.badge}
          </span>
          <h2 className="max-w-[720px] text-[30px] leading-[1.12] font-extrabold tracking-[-0.03em] md:text-5xl md:leading-[1.1]">
            {text.heading}
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map(({ id, image }) => {
            const service = text.items[id];

            return (
              <article
                key={id}
                className="border-line flex flex-col gap-3.5 rounded-3xl border px-3 pt-3 pb-6 md:gap-5 md:rounded-[32px] md:px-10 md:pt-8 md:pb-10"
              >
                <Image
                  {...image}
                  alt={service.imageAlt}
                  className="h-auto w-full rounded-2xl"
                />
                <div className="flex flex-col gap-2.5 px-2 md:gap-5 md:px-0">
                  <h3 className="text-[22px] font-bold tracking-[-0.02em] md:text-[30px]">
                    {service.title}
                  </h3>
                  <p className="text-muted leading-[1.6] md:text-[17px] md:leading-[1.65]">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="text-brand md:text-ink md:hover:text-brand self-start py-2 text-[15px] font-semibold md:px-[22px] md:py-[13px]"
                  >
                    {service.cta} →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
