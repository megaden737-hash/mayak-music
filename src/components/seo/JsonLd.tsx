import { LABEL_STATS, SITE } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE.name,
    description: SITE.tagline,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero/hero-main.jpg`,
    telephone: SITE.phones.map((phone) => phone.href.replace("tel:", "")),
    email: SITE.email,
    foundingDate: String(SITE.since),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Болотная наб., 3, стр. 1",
      addressLocality: "Москва",
      addressCountry: "RU",
    },
    areaServed: "Москва",
    sameAs: [
      SITE.telegram,
      SITE.instagram,
      SITE.vk,
      SITE.youtube,
      LABEL_STATS.yandexUrl,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
