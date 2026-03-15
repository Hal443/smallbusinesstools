import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ToolHero } from "@/components/tools/tool-hero"
import { GeneratorCard } from "@/components/tools/generator-card"
import { ExampleLibrary } from "@/components/tools/example-library"
import { GuideSection } from "@/components/tools/guide-section"
import { FAQSection } from "@/components/tools/faq-section"
import { RelatedTools } from "@/components/tools/related-tools"
import { getToolBySlug, getToolsByCategory, tools, type Tool } from "@/data/tools"

// Tool-specific content imports
import * as latePaymentContent from "@/data/tool-content/late-payment-reminder-email-generator"
import * as invoiceEmailContent from "@/data/tool-content/invoice-email-generator"
import * as reviewResponseContent from "@/data/tool-content/google-review-response-generator"
import * as apologyEmailContent from "@/data/tool-content/customer-apology-email-generator"
import * as jobDescriptionContent from "@/data/tool-content/job-description-generator"
import * as sloganGeneratorContent from "@/data/tool-content/business-slogan-generator"

// Map of tool slugs to their content
const toolContent: Record<string, typeof latePaymentContent | null> = {
  "late-payment-reminder-email-generator": latePaymentContent,
  "invoice-email-generator": invoiceEmailContent,
  "google-review-response-generator": reviewResponseContent,
  "customer-apology-email-generator": apologyEmailContent,
  "job-description-generator": jobDescriptionContent,
  "business-slogan-generator": sloganGeneratorContent,
}

export function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getToolBySlug(slug)

  if (!tool) {
    return {
      title: "Tool Not Found",
    }
  }

  return {
    title: `${tool.name} - Small Business Tools AI`,
    description: tool.shortDescription,
  }
}

function getRelatedTools(tool: Tool, relatedSlugs?: string[]): Tool[] {
  if (relatedSlugs && relatedSlugs.length > 0) {
    return relatedSlugs
      .map((slug) => getToolBySlug(slug))
      .filter((t): t is Tool => t !== undefined)
      .slice(0, 3)
  }
  
  // Fallback to category-based related tools
  return getToolsByCategory(tool.category)
    .filter((t) => t.id !== tool.id)
    .slice(0, 3)
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getToolBySlug(slug)

  if (!tool) {
    notFound()
  }

  const content = toolContent[slug]
  const relatedTools = getRelatedTools(tool, content?.relatedToolSlugs)

  // Dynamic titles based on tool category
  const getGeneratorTitle = () => {
    if (tool.category === "HR") return "Generate Your Job Description"
    if (tool.category === "Marketing") {
      if (slug.includes("slogan")) return "Generate Your Slogans"
      return "Generate Your Response"
    }
    return "Generate Your Email"
  }

  const getGeneratorDescription = () => {
    if (tool.category === "HR") return "Fill in the details below to create a compelling job description"
    if (slug.includes("slogan")) return "Tell us about your business to generate memorable slogans"
    if (slug.includes("review")) return "Paste the customer review and we'll help you craft the perfect response"
    return "Fill in the details below to create a professional email"
  }

  const getExamplesTitle = () => {
    if (slug.includes("slogan")) return "Example Business Slogans"
    if (slug.includes("job")) return "Example Job Descriptions"
    if (slug.includes("review")) return "Example Review Responses"
    if (slug.includes("invoice")) return "Example Invoice Emails"
    if (slug.includes("apology")) return "Example Apology Emails"
    return "Example Emails"
  }

  const getGuideTitle = () => {
    if (slug.includes("slogan")) return "How to Create Memorable Slogans"
    if (slug.includes("job")) return "How to Write Effective Job Descriptions"
    if (slug.includes("review")) return "How to Respond to Customer Reviews"
    if (slug.includes("invoice")) return "How to Write Invoice Emails That Get Paid"
    if (slug.includes("apology")) return "How to Write Sincere Apology Emails"
    return "Best Practices Guide"
  }

  const getButtonText = () => {
    if (slug.includes("slogan")) return "Generate Slogans"
    if (slug.includes("job")) return "Generate Job Description"
    if (slug.includes("review")) return "Generate Response"
    return "Generate Email"
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
          {/* Hero Section */}
          <ToolHero
            title={tool.name}
            description={tool.shortDescription}
            category={tool.category}
          />

          {/* Generator Card */}
          {content ? (
            <div className="mb-12">
              <GeneratorCard
                title={getGeneratorTitle()}
                description={getGeneratorDescription()}
                fields={content.generatorFields}
                mockOutput={content.mockOutput}
                buttonText={getButtonText()}
              />
            </div>
          ) : (
            <div className="mb-12 bg-muted/50 rounded-lg p-8 text-center border border-dashed border-border">
              <p className="text-muted-foreground">Generator coming soon</p>
            </div>
          )}

          {/* Example Library */}
          {content?.examples && (
            <div className="mb-12">
              <ExampleLibrary
                title={getExamplesTitle()}
                examples={content.examples}
              />
            </div>
          )}

          {/* Guide Section */}
          {content?.guideContent && (
            <div className="mb-12">
              <GuideSection
                title={getGuideTitle()}
                content={content.guideContent}
              />
            </div>
          )}

          {/* FAQ Section */}
          {content?.faqs && (
            <div className="mb-12">
              <FAQSection faqs={content.faqs} />
            </div>
          )}

          {/* Related Tools Section */}
          <RelatedTools tools={relatedTools} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
