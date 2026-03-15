export type Tool = {
  id: string
  name: string
  slug: string
  shortDescription: string
  category: string
}

export const tools: Tool[] = [
  {
    id: "1",
    name: "Late Payment Reminder Email Generator",
    slug: "late-payment-reminder-email-generator",
    shortDescription:
      "Create professional payment reminder emails that maintain good client relationships while ensuring you get paid on time.",
    category: "Email",
  },
  {
    id: "2",
    name: "Invoice Email Generator",
    slug: "invoice-email-generator",
    shortDescription:
      "Generate clear, professional emails to send with your invoices that encourage prompt payment.",
    category: "Email",
  },
  {
    id: "3",
    name: "Google Review Response Generator",
    slug: "google-review-response-generator",
    shortDescription:
      "Craft thoughtful, personalized responses to customer reviews that strengthen your online reputation.",
    category: "Marketing",
  },
  {
    id: "4",
    name: "Customer Apology Email Generator",
    slug: "customer-apology-email-generator",
    shortDescription:
      "Write sincere apology emails that rebuild trust and turn negative experiences into positive outcomes.",
    category: "Email",
  },
  {
    id: "5",
    name: "Job Description Generator",
    slug: "job-description-generator",
    shortDescription:
      "Create compelling job descriptions that attract qualified candidates and clearly communicate role expectations.",
    category: "HR",
  },
  {
    id: "6",
    name: "Business Slogan Generator",
    slug: "business-slogan-generator",
    shortDescription:
      "Generate catchy, memorable slogans that capture your brand essence and resonate with customers.",
    category: "Marketing",
  },
]

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug)
}

export function getToolsByCategory(category: string): Tool[] {
  return tools.filter((tool) => tool.category === category)
}
