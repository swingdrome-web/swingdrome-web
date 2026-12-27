import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Swingdrome";
const description = "Canta en coro en Madrid, Rivas y Alcalá";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://www.swingdrome.com"),
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title,
    description,
    siteName: title,
    locale: "es_ES",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${archivo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
