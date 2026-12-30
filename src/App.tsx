import { Buy, Club, Edition, Hero, Monthly, Price, SiteFooter } from "@/sections"

/** A página só compõe seções. Cada seção vive em `src/sections/`. */
export default function App() {
  return (
    <>
      <main id="conteudo">
        <Hero />
        <Club />
        <Edition />
        <Monthly />
        <Buy />
        <Price />
      </main>
      <SiteFooter />
    </>
  )
}
