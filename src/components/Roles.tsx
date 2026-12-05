import Image from "next/image";

import { roleGroups } from "@/content";

export const Roles = () => {
  return (
    <section id="roles" className="wrap pb-12 md:pb-[72px]">
      <div className="flex flex-col gap-6 rounded-[28px] bg-white p-2.5 pb-7 md:gap-10 md:rounded-[40px] md:p-4 md:pb-14">
        <Image
          src="/image_line.webp"
          alt="Professionals in different roles: a video meeting, a developer, an analyst, warehouse managers and an office administrator"
          width={2880}
          height={360}
          className="h-[130px] w-full rounded-[20px] object-cover object-[30%_50%] md:h-[clamp(140px,16vw,220px)] md:rounded-[28px] md:object-center"
        />
        <div className="flex flex-col gap-6 px-2.5 md:gap-10 md:px-10">
          <div className="flex flex-col gap-2 md:gap-3">
            <h2 className="text-[26px] font-extrabold tracking-[-0.03em] md:text-[40px]">
              Roles we recruit for
            </h2>
            <p className="text-muted text-[15px] md:text-[17px]">
              Technical, non-technical, and everything in between.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            {roleGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-3 md:gap-4">
                <h3
                  className={`text-sm font-bold md:text-[15px] ${group.headingTone}`}
                >
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2 md:gap-2.5">
                  {group.roles.map((role) => (
                    <li
                      key={role}
                      className={`rounded-full px-3.5 py-2 text-sm font-medium md:px-[18px] md:py-2.5 md:text-[15px] ${group.pillTone}`}
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
