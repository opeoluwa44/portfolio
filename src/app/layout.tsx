import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Opeoluwa Bello — Frontend & React Native Engineer",
  description:
    "Portfolio of Opeoluwa Bello, a Frontend and React Native Engineer building fast, scalable web and mobile experiences with React, TypeScript, and modern frontend technologies.",
  keywords: [
    "Frontend Engineer",
    "React Native",
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Mobile Developer",
    "Web Developer",
    "Opeoluwa Bello",
  ],
  authors: [{ name: "Opeoluwa Bello" }],
  openGraph: {
    title: "Opeoluwa Bello — Frontend & React Native Engineer",
    description:
      "Portfolio of Opeoluwa Bello, a Frontend and React Native Engineer building fast, scalable web and mobile experiences.",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Opeoluwa Bello — Frontend & React Native Engineer",
    description:
      "Portfolio of Opeoluwa Bello, a Frontend and React Native Engineer building fast, scalable web and mobile experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-sans antialiased bg-[#0a0a0a] text-neutral-200">
        {children}
      </body>
    </html>
  );
}
