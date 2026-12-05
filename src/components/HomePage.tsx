import Head from "next/head";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Roles } from "@/components/Roles";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { WhyUs } from "@/components/WhyUs";
import { siteUrl } from "@/content";
import { locales, useDictionary, useLocale, type Locale } from "@/i18n";

export const HomePage = () => {
  const locale = useLocale();
  const { meta } = useDictionary();
  const url = (target: Locale) => siteUrl + locales[target].path;

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={url(locale)} />
        <link rel="alternate" hrefLang="en" href={url("en")} />
        <link rel="alternate" hrefLang="th" href={url("th")} />
        <link rel="alternate" hrefLang="x-default" href={url("en")} />
      </Head>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyUs />
        <Process />
        <Roles />
      </main>
      <Footer />
    </>
  );
};
