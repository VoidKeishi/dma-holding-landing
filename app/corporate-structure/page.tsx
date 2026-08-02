import type { Metadata } from "next"
import Navigation from "@/components/Navigation"
import CorporateStructure from "@/components/CorporateStructure"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Corporate Structure",
  description:
    "Discovery Minerals Asia is building a Southeast Asian natural resources platform focused on the acquisition, development and operation of mining assets, critical minerals processing infrastructure, and integrated resource projects across the region.",
}

export default function CorporateStructurePage() {
  return (
    <>
      <Navigation />
      <main className="pt-[72px] md:pt-20">
        <CorporateStructure />
      </main>
      <Footer />
    </>
  )
}
