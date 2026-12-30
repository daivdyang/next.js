import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from '@/components/theme/ThemeContext'
import { themeScript } from '@/components/theme/themeScript'
import SectionContainer from '@/components/SectionContainer'
import Header from '@/components/navigation/Header'
import Footer from '@/components/navigation/Footer'
import { SITE_NAME, SITE_URL } from '@/data/site'

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  // relative URLs in metadata (canonical, Open Graph) are resolved against this
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: "Knock blogs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // - suppressHydrationWarning: themeScript adds the `dark` class and color-scheme
    //   to <html> before hydration, so its attributes intentionally differ from the server render
    // - data-scroll-behavior: keep smooth scrolling for in-page anchors, but let Next.js
    //   jump instantly on route changes (Next.js 16 no longer does this by default)
    <html
      lang="en"
      className={`${geistSans.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000" />
      </head>
      <body
        className={`bg-white pl-[calc(100vw-100%)] text-black antialiased dark:bg-gray-950 dark:text-white ${geistMono.variable} p-4`}
      >
        <ThemeProvider>
          <SectionContainer>
            <div className="flex h-screen flex-col justify-between font-sans">
              {/* <SearchProvider> */}
                <Header />
                <main className="mb-auto">{children}</main>
              {/* </SearchProvider> */}
              <Footer />
            </div>
          </SectionContainer>
        </ThemeProvider>
      </body>
    </html>
  );
}
