import type { GeneratorField } from "@/components/tools/generator-card"
import type { Example } from "@/components/tools/example-library"
import type { FAQ } from "@/components/tools/faq-section"

export const generatorFields: GeneratorField[] = [
  {
    id: "issueType",
    label: "Issue Type",
    type: "select",
    placeholder: "Select issue type",
    options: [
      { value: "delay", label: "Shipping/Delivery Delay" },
      { value: "quality", label: "Product Quality Issue" },
      { value: "service", label: "Poor Service Experience" },
      { value: "billing", label: "Billing Error" },
      { value: "communication", label: "Communication Failure" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "severity",
    label: "Issue Severity",
    type: "select",
    placeholder: "Select severity",
    options: [
      { value: "minor", label: "Minor Inconvenience" },
      { value: "moderate", label: "Moderate Issue" },
      { value: "major", label: "Major Problem" },
    ],
  },
  {
    id: "tone",
    label: "Email Tone",
    type: "select",
    placeholder: "Select tone",
    options: [
      { value: "empathetic", label: "Empathetic & Warm" },
      { value: "formal", label: "Formal & Professional" },
      { value: "solution-focused", label: "Solution-Focused" },
    ],
  },
  {
    id: "issueDescription",
    label: "Describe What Happened",
    type: "textarea",
    placeholder: "Briefly describe the issue that occurred...",
  },
  {
    id: "resolution",
    label: "Resolution Offered",
    type: "textarea",
    placeholder: "What are you offering to make it right? (refund, replacement, discount, etc.)",
  },
  {
    id: "customerName",
    label: "Customer Name",
    type: "text",
    placeholder: "e.g., David",
  },
]

export const mockOutput = `Subject: Our Sincere Apologies - We Want to Make This Right

Dear David,

I want to personally apologize for the shipping delay you experienced with your recent order. I completely understand how frustrating it must be to wait longer than expected for something you were looking forward to receiving.

You trusted us with your order, and we let you down. There's no excuse for this, and I take full responsibility on behalf of our team.

Here's what we're doing to make this right:
- Your order has been upgraded to express shipping at no additional cost
- We've applied a 20% discount to your account for your next purchase
- I'm personally tracking your package and will send you updates

Your package is now scheduled to arrive by Thursday, March 21st.

If there's anything else I can do to make this situation better, please don't hesitate to reach out to me directly at support@company.com.

Thank you for your patience and for giving us the opportunity to make things right.

Sincerely,
[Your Name]
Customer Experience Manager`

export const examples: Example[] = [
  {
    id: "delivery-delay",
    title: "Shipping Delay Apology",
    content: `Subject: We're Sorry About Your Delayed Order

Dear Michelle,

I owe you an apology. Your order #45892 was supposed to arrive three days ago, and I know that's not the experience you expected or deserve.

We hit an unexpected snag with our shipping carrier that affected a number of orders, including yours. While I know that explanation doesn't make the wait any easier, I want you to know we've already taken steps to prevent this from happening again.

To make this right, I've done two things:
1. Upgraded your shipping to overnight delivery at no charge - your package will arrive tomorrow
2. Added a $15 credit to your account as a thank-you for your patience

I genuinely appreciate you choosing us, and I'm sorry we let you down this time. If there's anything else I can do, just reply to this email.

Warm regards,
[Your Name]`,
  },
  {
    id: "product-quality",
    title: "Product Quality Issue Apology",
    content: `Subject: We're Sorry - Let's Fix This

Hi James,

Thank you for reaching out about the defective headphones you received. I'm truly sorry you had this experience - that's not the quality we stand behind, and you deserve better.

A product leaving our warehouse in anything less than perfect condition is unacceptable, and I apologize for the inconvenience this has caused you.

Here's how we'll make it right:
- A brand new replacement is already on its way to you (arriving Wednesday)
- No need to return the defective pair - please recycle or dispose of it
- I've added a 25% discount code (SORRY25) for your next order

We test our products carefully, but clearly something slipped through. Your feedback helps us improve, and I've shared this with our quality control team.

Thank you for your patience and for giving us the chance to fix this.

Best,
[Your Name]
Customer Care Team`,
  },
  {
    id: "service-experience",
    title: "Poor Service Experience Apology",
    content: `Subject: I'm Sorry We Let You Down

Dear Patricia,

I just read about your experience at our downtown location last Saturday, and I want to sincerely apologize. What you described - being ignored by staff and then receiving incorrect information - is completely unacceptable.

You came to us for help, and instead of the friendly, knowledgeable service we pride ourselves on, you were made to feel like an inconvenience. That breaks my heart, and I'm genuinely sorry.

I've already spoken with the store manager about your experience, and we're addressing this directly with the team members involved. Your feedback matters, and it's helping us get better.

I'd love the chance to show you the experience you should have had. I've arranged for our assistant manager, Carlos, to personally assist you on your next visit. I've also enclosed a $50 gift card as a token of our apology.

Please give us another chance. I promise we'll do better.

Sincerely,
[Your Name]
Regional Director`,
  },
]

export const guideContent = `An effective apology email can transform an angry customer into a loyal advocate. The key is authenticity - customers can tell the difference between a genuine apology and a corporate form letter.

Start by acknowledging the specific issue and taking responsibility. Avoid phrases like "we're sorry you feel that way" which deflect blame. Instead, say "I'm sorry we made this mistake" or "we let you down." Use "I" instead of "we" when possible to make it feel more personal.

Explain what happened briefly, but don't make excuses. Customers appreciate transparency, but they don't want to hear why their problem isn't your fault. Focus most of your email on the solution - what you're doing to fix their specific problem and what you're doing to prevent it from happening to others.

Always offer something concrete to make it right. This could be a refund, replacement, discount, or credit depending on the severity. The gesture should match the inconvenience caused. End by thanking them for their patience and inviting further communication if needed.`

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "How quickly should I send an apology email?",
    answer: "Send your apology email as soon as you become aware of the issue - ideally within a few hours, and definitely within 24 hours. Speed matters because it shows the customer that their concerns are a priority. A delayed apology can feel insincere, like you're only responding because you had to.",
  },
  {
    id: "faq-2",
    question: "Should I offer compensation in every apology email?",
    answer: "Not necessarily every time, but for any issue that caused real inconvenience to the customer, yes. The compensation should match the severity of the problem - a minor inconvenience might warrant a small discount, while a major issue might require a full refund plus a future credit. When in doubt, err on the side of generosity; the cost of losing a customer far exceeds most compensation offers.",
  },
  {
    id: "faq-3",
    question: "How do I apologize without admitting legal liability?",
    answer: "You can express empathy and apologize for the customer's experience without admitting fault for any specific claim. Use phrases like 'I'm sorry for the frustration you experienced' or 'I understand this situation has been difficult.' Focus on the emotional impact rather than admitting to specific failures. For serious issues with potential legal implications, consult with your legal team before responding.",
  },
]

export const relatedToolSlugs = ["late-payment-reminder-email-generator", "google-review-response-generator"]
