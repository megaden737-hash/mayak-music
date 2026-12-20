import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileDock } from "@/components/layout/MobileDock";
import { YandexMetrika } from "@/components/analytics/YandexMetrika";
import { CityProvider } from "@/components/city/CityProvider";
import { OG_IMAGE, SITE_URL } from "@/lib/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Mayak Music",
    title: "Mayak Music — студия на Красном Октябре",
    description:
      "Студия на Красном Октябре с 2019. Залы от 900 ₽/час, биты, школа и релиз.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayak Music",
    description: "Студия и команда артиста на Красном Октябре",
    images: [OG_IMAGE.url],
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
    if (city && city.mode === 'world') {
      document.documentElement.setAttribute('data-city', 'world');
      document.documentElement.setAttribute('data-city-name', city.name || 'Другой город');
    } else {
      document.documentElement.setAttribute('data-city', 'moscow');
      document.documentElement.setAttribute('data-city-name', 'Москва');
    }
  } catch (err) {
    document.documentElement.setAttribute('data-city', 'moscow');
    document.documentElement.setAttribute('data-city-name', 'Москва');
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
      data-city="moscow"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <YandexMetrika />
        <CityProvider>
          <div className="site-chrome">
            <Header />
            <main className="overflow-x-clip pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-0">
              {children}
            </main>
            <Footer />
            <MobileDock />
          </div>
        </CityProvider>
      </body>
    </html>
  );
}
