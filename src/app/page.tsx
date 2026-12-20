import type { Metadata } from "next";
import { NightHome } from "@/components/home/NightHome";
import { AgencyHome } from "@/components/home/AgencyHome";
import { Faq } from "@/components/home/Faq";
import { CitySwitch } from "@/components/city/CityProvider";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Mayak Music — студия на Красном Октябре",
    description:
      "Профессиональная студия и команда артиста на Красном Октябре, Москва, с 2019. Залы от 900 ₽/час, биты, школа, релиз от 3 900 ₽.",
    path: "/",
  }),
  title: { absolute: "Mayak Music — студия на Красном Октябре" },
};

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <CitySwitch moscow={<NightHome />} world={<AgencyHome />} />
      <Faq />
    </>
  );
}
