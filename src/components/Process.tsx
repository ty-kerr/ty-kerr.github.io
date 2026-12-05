import { processOutcome, processSteps } from "@/content";

// A vertical timeline on narrow screens, seven cards in a row on wide ones.
const stepClass =
  "relative flex items-start gap-4 pb-5 lg:min-h-[140px] lg:flex-col lg:gap-3.5 lg:rounded-[20px] lg:px-[18px] lg:py-5";
const markerClass =
  "relative flex size-9 flex-none items-center justify-center rounded-full text-[15px] font-bold lg:size-10";
const labelClass = "pt-[7px] leading-[1.35] lg:pt-0 lg:text-[15px]";

export const Process = () => {
  return (
    <section
      id="how"
      className="wrap flex flex-col gap-6 py-12 md:gap-8 md:py-[72px]"
    >
      <div className="flex flex-col gap-2 md:gap-3.5">
        <h2 className="text-[30px] font-extrabold tracking-[-0.03em] md:text-5xl">
          How we work
        </h2>
        <p className="text-muted md:text-lg">
          We streamline hiring so you can focus on growth.
        </p>
      </div>
      <ol className="relative rounded-3xl bg-white px-5 pt-6 pb-1 lg:grid lg:grid-cols-7 lg:gap-2.5 lg:bg-transparent lg:p-0">
        <div
          aria-hidden="true"
          className="bg-rail absolute top-10 bottom-10 left-[37px] w-0.5 lg:hidden"
        />
        {processSteps.map((step, index) => (
          <li key={step} className={`${stepClass} lg:bg-white`}>
            <span className={`${markerClass} bg-brand text-white`}>
              {index + 1}
            </span>
            <span className={`${labelClass} font-semibold`}>{step}</span>
          </li>
        ))}
        <li className={`${stepClass} lg:bg-leaf`}>
          <span
            className={`${markerClass} bg-leaf lg:text-leaf-dark text-white lg:bg-white`}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M5 12l5 5 9-10" />
            </svg>
          </span>
          <span
            className={`${labelClass} text-leaf-dark lg:text-leaf-ink font-bold`}
          >
            {processOutcome}
          </span>
        </li>
      </ol>
    </section>
  );
};
