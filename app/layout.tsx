import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { artist } from "@/data/artist";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["400", "700", "800"],
  subsets: ["latin"],
});

const title = `${artist.name} — The Eco Collection`;
const description =
  "AI Engineer & Web Developer, now an AI Evaluation Task Author at Cobalt. A portfolio exhibited as a walkable museum.";

// The share image comes from app/opengraph-image.tsx; on Vercel, metadataBase defaults to the production URL.
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "The Eco Collection", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            // Light by default on every visit; a dark choice lasts only for this tab's visit.
            // A visitor already admitted in this tab skips the ticket with no flash.
            __html: `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("theme")==="dark")d.dataset.theme="dark";if(sessionStorage.getItem("admitted"))d.dataset.admitted="";}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
