import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientLayout from "../components/ClientLayout";
import Footer from "../components/Footer";
import { LanguageProvider } from "../contexts/LanguageContext";

const SITE_URL = "https://fixedaim.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FixedAim - Wireless Mouse & Keyboard Packet Loss Test, Aim Trainer",
    template: "%s",
  },
  description:
    "Free online wireless mouse packet loss test and keyboard packet loss test. Check mouse stutter, polling rate, missed keys, double typing, reaction time, and aim precision.",
  authors: [{ name: "FixedAim" }],
  creator: "FixedAim",
  publisher: "FixedAim",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "FixedAim",
    title: "FixedAim - Wireless Mouse & Keyboard Packet Loss Test, Aim Trainer",
    description:
      "Free online wireless mouse packet loss test and keyboard packet loss test. Check mouse stutter, polling rate, missed keys, double typing, reaction time, and aim precision.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FixedAim - Free Gaming Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FixedAim - Wireless Mouse & Keyboard Packet Loss Test, Aim Trainer",
    description:
      "The ultimate free platform to test clicking speed, typing WPM, reaction time, and aim precision.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/gun-pfp-192.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('fixedaim-theme');var sys=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=s==='dark'||(s!=='light'&&sys)?'dark':'light';document.documentElement.setAttribute('data-theme',t);document.documentElement.setAttribute('data-theme-setting',s||'system');var m=window.location.pathname.match(/^\\/(es|pt|de|fr|ja|id|ru|ar|ko|it|tr|zh|hi)(?:\\/|$)/);var l=m?m[1]:'en';document.documentElement.lang=l;document.documentElement.dir=(l==='ar'?'rtl':'ltr');}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%' }}>
            <ClientLayout>{children}</ClientLayout>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
