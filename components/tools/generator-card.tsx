"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, Copy, RefreshCw, Check } from "lucide-react"

export type GeneratorField = {
  id: string
  label: string
  type: "text" | "textarea" | "select" | "number"
  placeholder?: string
  options?: { value: string; label: string }[]
}

type GeneratorCardProps = {
  title?: string
  description?: string
  fields: GeneratorField[]
  mockOutput: string
  buttonText?: string
}

export function GeneratorCard({ 
  title = "Generator", 
  description = "Fill in the details below to generate your content",
  fields,
  mockOutput,
  buttonText = "Generate"
}: GeneratorCardProps) {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [output, setOutput] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    // Simulate generation delay
    setTimeout(() => {
      setOutput(mockOutput)
      setIsGenerating(false)
    }, 800)
  }

  const handleRegenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setOutput(mockOutput)
      setIsGenerating(false)
    }, 800)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const updateField = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Sparkles className="h-5 w-5 text-accent" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.id} className={field.type === "textarea" ? "md:col-span-2" : ""}>
              <Label htmlFor={field.id} className="text-sm font-medium text-foreground mb-2 block">
                {field.label}
              </Label>
              {field.type === "select" && field.options ? (
                <Select onValueChange={(value) => updateField(field.id, value)}>
                  <SelectTrigger id={field.id}>
                    <SelectValue placeholder={field.placeholder || `Select ${field.label.toLowerCase()}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === "textarea" ? (
                <Textarea
                  id={field.id}
                  placeholder={field.placeholder}
                  value={formData[field.id] || ""}
                  onChange={(e) => updateField(field.id, e.target.value)}
                  rows={3}
                />
              ) : field.type === "number" ? (
                <Input
                  id={field.id}
                  type="number"
                  placeholder={field.placeholder}
                  value={formData[field.id] || ""}
                  onChange={(e) => updateField(field.id, e.target.value)}
                />
              ) : (
                <Input
                  id={field.id}
                  type="text"
                  placeholder={field.placeholder}
                  value={formData[field.id] || ""}
                  onChange={(e) => updateField(field.id, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>

        <Button onClick={handleGenerate} disabled={isGenerating} className="w-full md:w-auto">
          {isGenerating ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" />
              {buttonText}
            </>
          )}
        </Button>

        {output && (
          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">{output}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </>
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={handleRegenerate} disabled={isGenerating}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isGenerating ? "animate-spin" : ""}`} />
                Regenerate
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
