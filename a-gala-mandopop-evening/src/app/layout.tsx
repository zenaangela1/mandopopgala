import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A Gala Mandopop Evening | NICE PIK 2 Jakarta, 24 Januari 2027",
  description:
    "A Gala Mandopop Evening — konser Hai Lai A Mu, Nicholas Teo, dan Desy Huang di NICE PIK 2, Jakarta, Minggu 24 Januari 2027. Perayaan lagu-lagu Mandopop lintas generasi menjelang Imlek 2578 Kongzili.",
  openGraph: {
    title: "A Gala Mandopop Evening",
    description:
      "Hai Lai A Mu, Nicholas Teo, dan Desy Huang — NICE PIK 2, Jakarta, 24 Januari 2027.",
    images: ["/images/banner.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
