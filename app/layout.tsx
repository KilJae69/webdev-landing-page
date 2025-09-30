import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { Roboto, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import Providers from "@/lib/providers";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import { metaHome } from "@/lib/metadata";

const roboto = Roboto({
  variable: "--font-roboto",
  display: "swap",
});
const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto_condensed",
  display: "swap",
});

export const metadata: Metadata = metaHome();

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="h-full" lang={"rs"}>
      <body
        className={`${roboto.variable} ${robotoCondensed.variable} antialiased relative flex min-h-full flex-col`}
      >
        <NextIntlClientProvider>
          <Providers>
            <Header/>
            <main>{children}</main>
            <Footer />
            <div id="modal-root"></div>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
