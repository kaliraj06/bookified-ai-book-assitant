import type { Metadata } from "next";
import { IBM_Plex_Serif , Mona_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const ibmPlexSerif =  ({
  variable: "--font-ibm-plex-serif",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  display : 'swap'
});

const monaSans = Mona_Sans({
  variable: "--font-mona-sons",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  display : 'swap'
});

export const metadata: Metadata = {
  title: "Bookified",
  description: "Transforms your books into interactive ai conversations",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSerif.variable} ${monaSans.variable} relative font-sans antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
