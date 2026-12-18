import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bindell | Technology for a more organized world",
  description:
    "Thoughtful software for the businesses that keep things moving. Meet Pilot, our flagship product for appointments, customers and everyday operations.",
};

/**
 * Runs before first paint: if the visitor allows motion, hide the hero until
 * the intro animation takes over (class "m"). A timeout guarantees the page
 * never stays hidden if the script bundle fails to load.
 */
const motionBoot = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: no-preference)').matches){d.classList.add('m');setTimeout(function(){if(!window.__m)d.classList.remove('m')},3500)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body className={sora.className}>{children}</body>
    </html>
  );
}
