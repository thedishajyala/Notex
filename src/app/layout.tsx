import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notex | Personal CS Knowledge Hub",
  description: "A beautiful Markdown-based knowledge hub for CS students and developers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-950`}
    >
      <body className="h-full font-inter relative overflow-x-hidden">
        {/* Decorative Background Elements */}
        <div className="mesh-bg" />
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-[120px] animate-blob" />
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-purple-400/10 dark:bg-purple-600/5 rounded-full blur-[100px] animate-blob animation-delay-2000" />
          <div className="absolute bottom-[-10%] left-[20%] w-[35%] h-[35%] bg-amber-400/10 dark:bg-amber-600/5 rounded-full blur-[110px] animate-blob animation-delay-4000" />
        </div>

        <div className="flex min-h-screen relative z-10">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="flex-1 md:p-8 p-4">
              <div className="max-w-5xl mx-auto">
                {children}
              </div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
