import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedTools } from "@/components/featured-tools"
import { HowItWorks } from "@/components/how-it-works"
import { Examples } from "@/components/examples"
import { EmailSignup } from "@/components/email-signup"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedTools />
        <HowItWorks />
        <Examples />
        <EmailSignup />
      </main>
      <Footer />
    </div>
  )
}
