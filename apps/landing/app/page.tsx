import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedAnime } from "@/components/featured-anime"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorks } from "@/components/how-it-works"
import { StatsBar } from "@/components/stats-bar"
import { CtaBanner } from "@/components/cta-banner"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedAnime />
        <StatsBar />
        <FeaturesSection />
        <HowItWorks />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
