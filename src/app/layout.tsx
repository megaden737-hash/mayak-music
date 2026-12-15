import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TelegramFloat } from "@/components/layout/TelegramFloat";
import { MobileDock } from "@/components/layout/MobileDock";
import { YandexMetrika } from "@/components/analytics/YandexMetrika";
import { CityGate } from "@/components/city/CityGate";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mayak-music.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mayak Music — студия на Красном Октябре",
    template: "%s · Mayak Music",
  },
  description:
    "Профессиональная студия и команда артиста на Красном Октябре, Москва, с 2019. Запись от 900 ₽/час, биты, школа, релиз от 3 900 ₽.",
  keywords: [
    "студия звукозаписи Москва",
    "Красный Октябрь студия",
    "аренда студии записи",
    "музыкальное агентство",
    "биты купить",
    "продвижение артиста",
    "Mayak Music",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteUrl,
    siteName: "Mayak Music",
    title: "Mayak Music — студия на Красном Октябре",
    description:
      "Бронь онлайн · от 900 ₽/час. Запись, репетиции, продакшн и продвижение.",
    images: [
      {
        url: "/images/hero/hero-main.jpg",
        width: 1200,
        height: 630,
        alt: "Mayak Music",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayak Music",
    description: "Студия и музыкальное агентство в Москве",
    images: ["/images/hero/hero-main.jpg"],
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/** Prevent FOUC: default light, restore saved theme before paint */
const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('mayak-theme');
    if (t !== 'dark' && t !== 'light') t = 'dark';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  try {
    var raw = localStorage.getItem('mayak-city');
    var city = raw ? JSON.parse(raw) : null;
    if (!city || (city.mode !== 'moscow' && city.mode !== 'world') || !city.name) {
      document.documentElement.setAttribute('data-city', 'ask');
    } else {
      document.documentElement.setAttribute('data-city', city.mode);
      document.documentElement.setAttribute('data-city-name', city.name);
    }
  } catch (err) {
    document.documentElement.setAttribute('data-city', 'ask');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${unbounded.variable}`}
      suppressHydrationWarning
      data-theme="dark"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <YandexMetrika />
        <div className="site-chrome">
          <Header />
          <main className="pb-20 md:pb-0">{children}</main>
          <Footer />
          <TelegramFloat />
          <MobileDock />
        </div>
        <CityGate />
      </body>
    </html>
  );
}
