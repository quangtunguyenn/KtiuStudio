import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Serif_Display, Montserrat, Newsreader } from "next/font/google";
import { Header } from "@/components/header";
import { Animations } from "@/components/animations";
import FloatingContact from "@/components/floating-contact";
import "./globals.css";

const display = Noto_Serif_Display({ subsets: ["latin", "vietnamese"], weight: ["200", "300", "400"], style: ["normal", "italic"], variable: "--f-display" });
const text = Newsreader({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--f-text" });
const sans = Montserrat({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500", "600"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: "Ktiu Studio — Chụp ảnh cưới, váy cưới & trang điểm cô dâu TP.HCM",
  description: "Ktiu Studio: chụp ảnh cưới prewedding, cho thuê váy cưới cao cấp, trang điểm cô dâu, phóng sự cưới và album cao cấp tại TP. Hồ Chí Minh.",
  icons: { icon: [{ url: "/KTIU-favicon-v4-nen-trang/favicon/favicon.ico?v=5", sizes: "any" }, { url: "/KTIU-favicon-v4-nen-trang/favicon/favicon.svg?v=5", type: "image/svg+xml" }, { url: "/KTIU-favicon-v4-nen-trang/favicon/favicon-32.png?v=5", sizes: "32x32" }], apple: "/KTIU-favicon-v4-nen-trang/favicon/apple-touch-icon.png?v=5" },
  manifest: "/KTIU-favicon-v4-nen-trang/favicon/site.webmanifest",
};

const noMotion = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${text.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: noMotion }} /></head>
      <body>
        <div className="pre" aria-hidden>
          <img className="pre-logo" src="/logo.png" alt="" />
          <i className="pre-line" />
        </div>
        <div className="progress" aria-hidden />
        <Header />
        {children}
        <FloatingContact />
        <Animations />
      </body>
    </html>
  );
}
