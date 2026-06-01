import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShortsRadar — Detect Trending YouTube Shorts Early",
  description: "Analyze YouTube Shorts upload patterns and engagement to predict trending topics 24-48 hours before they peak."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9a289bb1-ba56-4207-847b-262bd96c41a5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
