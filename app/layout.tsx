import type { Metadata } from "next";
import Providers from "@/app/providers";
import "@/styles/verbeterplanning.css";

export const metadata: Metadata = {
  title: "Précon — Verbeterplanning",
  description: "Gedeelde, live-bewerkbare verbeterplanning-tijdlijn",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
