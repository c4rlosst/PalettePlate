import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Ubuntu_Mono } from "next/font/google";
import "./globals.css";
const nunito = Nunito({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});
// Fredoka for the rounded headings, Ubuntu Mono for dates and meal names.
const fredoka = Fredoka({
  subsets: ["latin"],
  // Nothing heavier is loaded, so headings asking for bold stop at 600.
  weight: ["400", "600"],
  variable: "--font-fredoka",
  display: "swap",
});
const ubuntuMono = Ubuntu_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-ubuntu-mono",
  display: "swap",
});
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#C3D0DF",
};
export const metadata: Metadata = {
  title: {
    default: "PalettePlate — A little color, every day",
    template: "%s | PalettePlate",
  },
  description:
    "Explore familiar Filipino foods, log your meals, and discover more color at your own pace.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${fredoka.variable} ${ubuntuMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
