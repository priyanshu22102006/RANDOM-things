import "./globals.css";
import { heroFrame } from "@/rendering/heroAssets";
export const metadata = {
  title: "InnoFusion 4.0 | UEM Kolkata",
  description:
    "Explore InnoFusion 4.0, a 30-hour software and hardware hackathon at UEM Kolkata. Discover tracks, the event timeline, rewards and venue.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/assets/fonts/inter.woff2"
          crossOrigin="anonymous"
        />
        <link rel="preload" as="image" href={heroFrame("001")} />
      </head>
      <body>{children}</body>
    </html>
  );
}
