import { Search } from "lucide-react"

const examples = [
  "How to write a payment reminder email",
  "Professional invoice email template",
  "How to respond to a negative review",
  "Customer apology letter examples",
  "Job description for marketing manager",
  "Catchy business slogan ideas",
  "Follow-up email after quote",
  "Thank you email to customers",
]

export function Examples() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            What People Search For
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of small business owners solving these everyday challenges with AI.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {examples.map((example) => (
            <div
              key={example}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground hover:border-accent/50 hover:text-foreground transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4 text-accent" />
              {example}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
