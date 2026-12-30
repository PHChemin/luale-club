import { ClickEffects } from "@/components/handmade"
import { accentColor } from "@/lib/theme"
import { Buy, Club, Edition, Hero, Launch, Monthly, Price, SiteFooter } from "@/sections"

/** A página só compõe seções. Cada seção vive em `src/sections/`. */
export default function App() {
  return (
    <>
      <ClickEffects color={accentColor} />
      <main id="conteudo">
        <Hero />
        <Club />
        <Edition />
        <Monthly />
        <Buy />
        <Launch />
        <Price />
      </main>
      <SiteFooter />
    </>
  )
}
