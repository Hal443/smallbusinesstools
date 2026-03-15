import { Pencil, Sparkles, Copy } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Choose Your Tool",
    description: "Pick the AI tool that matches your task—email writing, content generation, or business communications.",
    icon: Pencil,
  },
  {
    number: "02",
    title: "Add Your Details",
    description: "Fill in a few quick details about your situation. Our forms are designed to be fast and simple.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Get Results Instantly",
    description: "Copy your AI-generated content and use it right away. Edit if needed, or generate new options.",
    icon: Copy,
  },
]

export function HowItWorks() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get professional results in under a minute. No signup required.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6">
                  <step.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <span className="text-sm font-medium text-accent mb-2">{step.number}</span>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
