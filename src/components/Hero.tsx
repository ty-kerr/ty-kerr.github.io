import Image from "next/image";

// Entrance timing lives in globals.css; each element only sets its start delay.
const word = "hero-word";

export const Hero = () => {
  return (
    <section
      id="top"
      className="wrap flex flex-col gap-7 pt-4 pb-10 md:gap-12 md:py-14"
    >
      <div className="flex flex-col gap-5 md:mx-auto md:max-w-[860px] md:items-center md:gap-6 md:text-center">
        <span className="hero-pop bg-mint text-leaf-dark self-start rounded-full px-3.5 py-2 text-[13px] font-semibold md:self-center md:px-[18px] md:py-2.5 md:text-sm">
          Outsourcing &amp; recruitment in Bangkok
        </span>
        <h1 className="text-[40px] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance md:text-[clamp(40px,5.4vw,76px)] md:leading-[1.04]">
          <span className={`${word} [--d:150ms]`}>Hiring,</span>{" "}
          <span className={`${word} [--d:240ms]`}>with</span>{" "}
          <span className={`${word} [--d:330ms]`}>real</span>{" "}
          <br className="hidden md:block" />
          <span className="hero-sweep text-brand to-highlight inline-block bg-linear-to-b from-transparent from-62% to-62% [--d:420ms]">
            attention
          </span>{" "}
          <span className={`${word} [--d:510ms]`}>to</span>{" "}
          <span className={`${word} [--d:600ms]`}>you.</span>
        </h1>
        <p className="hero-rise text-muted text-[17px] leading-[1.55] [--d:700ms] md:max-w-[600px] md:text-[19px] md:leading-[1.6]">
          Whether you need reliable support staff or top-level professionals, we
          take the time to understand your business and deliver people who fit.
        </p>
        <div className="flex flex-col gap-2.5 text-center font-semibold md:flex-row md:justify-center md:gap-3 md:pt-1">
          <a
            href="#contact"
            className="hero-glow bg-brand rounded-full px-[30px] py-4 text-white [--d:850ms] md:py-[17px]"
          >
            Find talent
          </a>
          <a
            href="#services"
            className="hero-rise hover:text-brand rounded-full bg-white px-[30px] py-4 [--d:950ms] md:py-[17px]"
          >
            See our services
          </a>
        </div>
      </div>
      <div className="hero-reveal overflow-hidden rounded-3xl [--d:300ms] md:rounded-[36px]">
        <Image
          src="/hero_1.webp"
          alt="An Attenco consultant shaking hands with a new hire"
          width={2880}
          height={1360}
          priority
          className="h-[260px] w-full object-cover object-[45%_35%] [--d:300ms] md:h-[clamp(320px,40vw,520px)] md:object-[50%_35%]"
        />
      </div>
    </section>
  );
};
