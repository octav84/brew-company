import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ReserveProvider } from "@/components/ui/reserve";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Poppins isn't a variable font, so weights are required
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Brew & Co. | Specialty coffee in Bermondsey", template: "%s | Brew & Co." },
  description:
    "Specialty coffee, fresh pastries and light lunches in Bermondsey, London. Open Mic Night every Friday and coffee tastings on Tuesday mornings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ReserveProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ReserveProvider>
      </body>
    </html>
  );
}
