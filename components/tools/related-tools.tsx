import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Tool } from "@/data/tools"

type RelatedToolsProps = {
  title?: string
  tools: Tool[]
}

export function RelatedTools({ title = "Related Tools", tools }: RelatedToolsProps) {
  if (tools.length === 0) return null

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground mb-6">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <Link key={tool.id} href={`/tools/${tool.slug}`} className="group">
            <Card className="h-full transition-all duration-200 hover:shadow-md hover:border-accent/50 bg-card">
              <CardHeader className="pb-2">
                <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded w-fit">
                  {tool.category}
                </span>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-base font-semibold text-foreground group-hover:text-accent transition-colors mb-2">
                  {tool.name}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground line-clamp-2">
                  {tool.shortDescription}
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
