import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Vijayalakshmi S — Full Stack Developer",
  description:
    "Full Stack Developer specializing in MERN stack, AI-powered web apps, and scalable systems. B.E. CSE @ Agni College of Technology.",
  keywords: ["Full Stack Developer", "MERN Stack", "React", "Next.js", "Chennai"],
  openGraph: {
    title: "Vijayalakshmi S — Full Stack Developer",
    description: "Building performant web applications with clean architecture.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#04050f] text-slate-200 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
