import CTASection from "../components/cta-section";
import Feature from "../components/feature";
import Footer from "../components/footer";
import Header from "../components/header";
import HeroSection from "../components/hero-section";
import PlansSection from "../components/plans-section";


export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <PlansSection />
      <Feature />
      <CTASection />
      <Footer />
    </main>
  )
}