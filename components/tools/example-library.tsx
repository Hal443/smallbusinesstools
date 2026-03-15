"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

export type Example = {
  id: string
  title: string
  content: string
}

type ExampleLibraryProps = {
  title?: string
  examples: Example[]
}

export function ExampleLibrary({ title = "Example Library", examples }: ExampleLibraryProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (example: Example) => {
    await navigator.clipboard.writeText(example.content)
    setCopiedId(example.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground mb-6">{title}</h2>
      <div className="space-y-4">
        {examples.map((example) => (
          <Card key={example.id} className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium text-foreground">
                  {example.title}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(example)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {copiedId === example.id ? (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                {example.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
