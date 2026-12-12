import type { Metadata, Viewport } from "next";
import { DisclaimerBar } from "@/components/disclaimer";
import { OptionalWebFonts } from "@/components/optional-web-fonts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.kicker}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#f3efe7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <OptionalWebFonts />
        <a className="skip" href="#main">
          跳到正文
        </a>
        <SiteHeader />
        <DisclaimerBar />
        <main id="main">
          <div className="wrap">{children}</div>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
