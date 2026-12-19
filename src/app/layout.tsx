import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

const poppins = localFont({
  src: [
    {
      path: "../fonts/poppins-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/poppins-bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Priya Roy | Full Stack Developer",
    template: "%s | Priya Roy",
  },
   verification: {
    google: "ABC123XYZ",
  },
  description:
    "Professional portfolio of Priya Roy, Full Stack MERN Developer skilled in Next.js, React.js, Node.js, Express.js and MongoDB. Explore my projects, experience and technical skills.",
};

export const viewport: Viewport = {
  themeColor: "#17141c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}