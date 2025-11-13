"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MenuAside from "./components/MenuAside";
import { useState } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [adminSubmenuOpen, setAdminSubmenuOpen] = useState(false);
  const [materiasSubmenuOpen, setMateriasSubmenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex">
          <MenuAside
            adminSubmenuOpen={adminSubmenuOpen}
            setAdminSubmenuOpen={setAdminSubmenuOpen}
            materiasSubmenuOpen={materiasSubmenuOpen}
            setMateriasSubmenuOpen={setMateriasSubmenuOpen}
            sidebarOpen={sidebarOpen}
          />
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}