import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ValueProposition } from "@/components/value-proposition"
import { ModulesOverview } from "@/components/modules-overview"
import { FeatureDeepDive } from "@/components/feature-deep-dive"
import { AccessControl } from "@/components/access-control"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ValueProposition />
      <ModulesOverview />
      <FeatureDeepDive />
      <AccessControl />
      <CTASection />
    </main>
  )
}
