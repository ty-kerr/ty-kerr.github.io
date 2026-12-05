import Head from "next/head";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Roles } from "@/components/Roles";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { WhyUs } from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <Head>
        <title>Attenco Solutions</title>
        <meta
          name="description"
          content="Outsourcing and recruitment in Bangkok. Attenco Solutions, attention to you."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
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
}
