import VideoConference from "@/components/VideoConference"
import { CollaborateInstantlySection } from "@/components/collaborate-instantly"
import { MinimizeDistractionsSection } from "@/components/minimize-distractions"
import { RemoteWorkSection } from "@/components/remote-work-comparison"
import { FAQSection } from "@/components/faq"
import { Footer } from "@/components/footer"
import { LandingFeaturePills } from "@/components/landing/landing-feature-pills"
import { LandingHeader } from "@/components/landing/landing-header"
import { LandingHero } from "@/components/landing/landing-hero"

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F7F6F3] font-sans">
      <LandingHeader />

      <LandingHero />

      <section className="px-6 pb-16 max-w-4xl mx-auto">
        <VideoConference className="w-full" />
      </section>

      <CollaborateInstantlySection />
      <MinimizeDistractionsSection />
      <RemoteWorkSection />
      <FAQSection />

      <LandingFeaturePills />

      <Footer />
    </div>
  )
}
