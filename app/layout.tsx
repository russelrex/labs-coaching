import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Montserrat } from "next/font/google";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["italic"],
  variable: "--font-barlow",
  display: "swap",
});

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "#LABS Coaching — Online Coaching | Build a Better You",
  description:
    "Online coaching for body transformation, muscle growth, fat loss and competitive bodybuilding. Individual meal and workout plans with weekly check-ins.",
  openGraph: {
    title: "#LABS Coaching — Online Coaching | Build a Better You",
    description:
      "Online coaching for body transformation, muscle growth, fat loss and competitive bodybuilding. Individual meal and workout plans with weekly check-ins.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "#LABS Coaching — Online Coaching | Build a Better You",
    description:
      "Online coaching for body transformation, muscle growth, fat loss and competitive bodybuilding. Individual meal and workout plans with weekly check-ins.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
