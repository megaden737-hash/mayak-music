import type { Metadata } from "next";

export const SITE_URL = "https://www.mayakmusic.moscow";

export const OG_IMAGE = {
  url: "/images/hero/hero-main.jpg",
  width: 1600,
  height: 1066,
  alt: "Студия Mayak Music на Красном Октябре",
} as const;

export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
