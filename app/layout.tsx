import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DashboardNavLink } from "@/components/dashboard/DashboardNavLink";
import { ModuleListServer } from "@/components/module-list-server";
import { ReviewBadge } from "@/components/reviews/ReviewBadge";
import { Sidebar } from "@/components/sidebar";
import { getCurrentUser } from "@/lib/data/auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevLearn - Plataforma de Aprendizaje Web",
  description: "Plataforma para aprender desarrollo web de forma práctica y progresiva.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();
  const userProp = user ? { email: user.email ?? "", id: user.id } : null;

  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="flex h-screen w-full bg-slate-950 text-slate-100">
          <Sidebar
            user={userProp}
            reviewBadge={user ? <ReviewBadge userId={user.id} /> : null}
            topLinks={user ? <DashboardNavLink /> : null}
          >
            <ModuleListServer userId={user?.id} />
          </Sidebar>
          <main className="min-w-0 flex-1 overflow-y-auto bg-slate-900 p-6 md:p-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
