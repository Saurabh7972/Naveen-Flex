import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/dm-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naveen Printers | Flex Printing, LED Signage & Offset Studio in Ahilyanagar",
  description:
    "Naveen Printers in Ahilyanagar / Ahmednagar for digital flex printing, backlit bank LED boards, 3D acrylic letters, stainless steel reception boards, vinyl, frosted glass film & offset printing.",
  keywords: [
    "Naveen Printers",
    "Naveen Printers Ahilyanagar",
    "Flex Printing Ahmednagar",
    "LED Sign Board Patwardhan Chowk",
    "Backlit Bank Board Ahilyanagar",
    "Steel Name Board Ahmednagar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#0f172a] selection:bg-[#cfe1ff] selection:text-[#0d1b36]">
        {children}
      </body>
    </html>
  );
}
