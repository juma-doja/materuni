import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./materuni.css";
import "maplibre-gl/dist/maplibre-gl.css";
import { AuthProvider } from "@/context/AuthContext";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Materuni — A Place to Feel | Kilimanjaro, Tanzania",
  description: "Discover Materuni Waterfalls and the highland landscapes of Kilimanjaro, Tanzania.",
  applicationName: "Materuni",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Materuni", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/materuni-app-192.png", sizes: "192x192", type: "image/png" },
      { url: "/materuni-app-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/materuni-app-apple.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: ["Materuni", "Materuni Waterfalls", "Kilimanjaro", "Tanzania", "Uru Mashariki"],
  openGraph: {
    title: "Meet you in Materuni",
    description: "A waterfall in the clouds. A village with a world of its own.",
    type: "website",
  },
  twitter: { card: "summary", title: "Meet you in Materuni" },
};

export const viewport: Viewport = {
  themeColor: "#171411",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sw" className={jakarta.variable}>
      <body className="bg-bg text-text-1 antialiased font-sans min-h-screen">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
