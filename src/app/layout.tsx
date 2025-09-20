import TopProgressBar from "@/components/common/TopProgressBar";
import type { Metadata } from "next";
import Head from "next/head";
import { rubik } from "../fonts/rubik";
import "./globals.css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css";

export const metadata: Metadata = {
  title: "ehko.ai - Built for Creators. Powered by audience demand.",
  description:
    "Creator’s own their ehko to turn their existing content and expertise into an always-on conversational AI version of them, so their audience can keep learning, engaging, and buying from them... even when they’re offline.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={rubik.variable}>
      <Head>
        <link rel="shortcut icon" href="/favicon.ico" />
      </Head>
      <body className="relative font-rubik text-foreground">
        <TopProgressBar />
        {children}
      </body>
    </html>
  );
}
