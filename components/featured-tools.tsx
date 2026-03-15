import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Mail, MessageSquare, FileText, Briefcase, Lightbulb, type LucideIcon } from "lucide-react"
import Link from "next/link"
import { tools } from "@/data/tools"

const iconMap: Record<string, LucideIcon> = {
  "late-payment-reminder-email-generator": Clock,
  "invoice-email-generator": Mail,
  "google-review-response-generator": MessageSquare,
  "customer-apology-email-generator": FileText,
  "job-description-generator": Briefcase,
  "business-slogan-generator": Lightbulb,
}

export function FeaturedTools() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Featured AI Tools
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical tools that solve real problems for small business owners. No fluff, just results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = iconMap[tool.slug] || Lightbulb
            return (
              <Link key={tool.id} href={`/tools/${tool.slug}`} className="group">
                <Card className="h-full transition-all duration-200 hover:shadow-lg hover:border-accent/50 bg-card">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                      {tool.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground">
                      {tool.shortDescription}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
