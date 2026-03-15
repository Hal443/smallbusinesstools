import Link from "next/link"
import { ArrowLeft } from "lucide-react"

type ToolHeroProps = {
  title: string
  description: string
  category: string
}

export function ToolHero({ title, description, category }: ToolHeroProps) {
  return (
    <div className="mb-8">
      <Link
        href="/tools"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Tools
      </Link>

      <span className="inline-block text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full mb-4">
        {category}
      </span>
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
        {title}
      </h1>
      <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
        {description}
      </p>
    </div>
  )
}
