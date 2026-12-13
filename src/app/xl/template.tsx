/**
 * Next.js "template" - i motsetning til layout.tsx remountes denne ved HVER
 * navigasjon innenfor /xl, slik at xl-page-in-animasjonen (se styles.css)
 * kjører på nytt for hver side. Ren CSS - robust og fungerer i alle
 * nettlesere, i motsetning til eksperimentelle View Transition-API-er.
 */
export default function XlTemplate({ children }: { children: React.ReactNode }) {
  return <div className="xl-page-transition">{children}</div>;
}
