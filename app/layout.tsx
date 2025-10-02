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
  weight: ["400", "500", "700", "900"],
  display: "swap",
  preload: true,
});
const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto_condensed",
  weight: ["400", "500", "700", "900"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = metaHome();

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="h-full" lang={"sr-Latn-RS"}>
      <body
        className={`${roboto.variable} ${robotoCondensed.variable}  relative flex min-h-full flex-col antialiased`}
      >
        <NextIntlClientProvider>
          <Providers>
            <Header />
            <main>{children}</main>
            <Footer />
            <div id="modal-root"></div>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
