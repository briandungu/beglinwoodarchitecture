import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { introScript } from "@/lib/motion";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const noindex = process.env.SITE_NOINDEX === "1";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Beglin Woods Architects | Architecture & Interiors in Kenya since 1991",
    template: "%s | Beglin Woods Architects",
  },
  description:
    "Beglin Woods Architects is a Nairobi practice of architects, interior designers and project managers, designing hotels, homes, offices, schools and hospitals across East Africa since 1991.",
  openGraph: {
    title: "Beglin Woods Architects",
    description: "Architects, interior designers and project managers. Kenya, since 1991.",
    images: ["/images/projects/anjarwalla-residence/1.jpg"],
    type: "website",
    siteName: "Beglin Woods Architects",
  },
  robots: noindex ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#151412",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Decides before first paint whether the intro curtain plays (homepage, once per session). */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="grain bg-paper text-ink">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[110] -translate-y-20 rounded-full bg-ink px-5 py-3 text-sm text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <div id="main">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
