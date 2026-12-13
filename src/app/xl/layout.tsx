import type { Metadata } from "next";
import { Playfair_Display, Newsreader, Inter } from "next/font/google";
import "./styles.css";
import { XlNav } from "@/components/xl/XlNav";
import { XlFooter } from "@/components/xl/XlFooter";

/**
 * Samme display-font som resten av Stuanytt bruker (src/app/layout.tsx) -
 * bevisst valg: knytter /xl visuelt til den faktiske avisa i stedet for å
 * innføre en ny, generisk "redaksjonell"-font (Fraunces m.fl. er blitt en
 * gjenkjennelig AI-generert-design-klisjé). Egen, uavhengig font-instans
 * her (ikke importert fra layout.tsx) - rører ikke den eksisterende filen.
 */
const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--xl-font-display",
  weight: ["700", "900"],
  style: ["normal", "italic"],
});

const read = Newsreader({
  subsets: ["latin"],
  variable: "--xl-font-read",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--xl-font-sans",
});

export const metadata: Metadata = {
  title: "Stuanytt Edition",
  description: "Stuanytt - konseptvisning",
};

/**
 * Egen, selvstendig seksjon av siden - gjenbruker samme data (artikler,
 * avstemninger) men med et helt annet visuelt uttrykk. Dette er IKKE en
 * ekte Next.js "root layout" (den eksisterende i src/app/layout.tsx er
 * fortsatt den eneste), så Header/Footer fra resten av siden rendres
 * fortsatt rundt dette - .xl-root er derfor en fullskjerms-overlay
 * (fixed inset-0) som visuelt dekker dem helt, uten at noe i den
 * eksisterende siden er endret.
 */
export default function XlLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="xl-scroll"
      className={`${display.variable} ${read.variable} ${sans.variable} xl-root fixed inset-0 z-[100] overflow-y-auto`}
      style={{ fontFamily: "var(--xl-font-sans), sans-serif" }}
    >
      <div className="xl-grain" />
      <XlNav />
      {children}
      <XlFooter />
    </div>
  );
}
