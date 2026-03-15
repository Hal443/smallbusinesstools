import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen } from "lucide-react"

type GuideSectionProps = {
  title?: string
  content: string
}

export function GuideSection({ title = "Quick Guide", content }: GuideSectionProps) {
  return (
    <section>
      <Card className="border-border bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <BookOpen className="h-5 w-5 text-accent" />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
