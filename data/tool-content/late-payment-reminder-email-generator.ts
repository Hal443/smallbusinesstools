import type { GeneratorField } from "@/components/tools/generator-card"
import type { Example } from "@/components/tools/example-library"
import type { FAQ } from "@/components/tools/faq-section"

export const generatorFields: GeneratorField[] = [
  {
    id: "tone",
    label: "Tone",
    type: "select",
    placeholder: "Select tone",
    options: [
      { value: "friendly", label: "Friendly" },
      { value: "professional", label: "Professional" },
      { value: "firm", label: "Firm" },
      { value: "urgent", label: "Urgent" },
    ],
  },
  {
    id: "industry",
    label: "Industry",
    type: "select",
    placeholder: "Select industry",
    options: [
      { value: "consulting", label: "Consulting" },
      { value: "creative", label: "Creative Services" },
      { value: "construction", label: "Construction" },
      { value: "technology", label: "Technology" },
      { value: "healthcare", label: "Healthcare" },
      { value: "retail", label: "Retail" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "length",
    label: "Email Length",
    type: "select",
    placeholder: "Select length",
    options: [
      { value: "short", label: "Short (2-3 sentences)" },
      { value: "medium", label: "Medium (1 paragraph)" },
      { value: "long", label: "Long (2-3 paragraphs)" },
    ],
  },
  {
    id: "invoiceAmount",
    label: "Invoice Amount ($)",
    type: "text",
    placeholder: "e.g., 2,500",
  },
  {
    id: "daysOverdue",
    label: "Days Overdue",
    type: "number",
    placeholder: "e.g., 30",
  },
  {
    id: "context",
    label: "Additional Context",
    type: "textarea",
    placeholder: "Any specific details about the project, client relationship, or previous communication...",
  },
]

export const mockOutput = `Subject: Friendly Reminder: Invoice #1247 - Payment Due

Hi Sarah,

I hope this message finds you well. I wanted to reach out regarding Invoice #1247 for $2,500, which was due on February 15th. I understand that things can get busy, and payments sometimes slip through the cracks.

If you've already sent the payment, please disregard this message and accept my thanks. If not, I'd appreciate it if you could process this at your earliest convenience. Please let me know if you have any questions about the invoice or if there's anything I can help clarify.

Thank you for your continued partnership. I truly value working with you and look forward to our continued collaboration.

Best regards,
[Your Name]`

export const examples: Example[] = [
  {
    id: "friendly",
    title: "Friendly Reminder (7 Days Overdue)",
    content: `Subject: Quick Reminder: Invoice #1052 Due

Hi Alex,

Hope you're having a great week! I just wanted to send a quick reminder about Invoice #1052 for $1,200, which was due last week. No worries if it slipped by - these things happen to all of us.

When you get a chance, could you let me know when I might expect payment? If there are any issues with the invoice, I'm happy to help sort them out.

Thanks so much!

Best,
[Your Name]`,
  },
  {
    id: "professional",
    title: "Professional Reminder (14 Days Overdue)",
    content: `Subject: Payment Reminder: Invoice #2089 - 14 Days Past Due

Dear Mr. Thompson,

I am writing to follow up on Invoice #2089 in the amount of $4,750, which was due on March 1st, 2024. According to our records, this payment remains outstanding.

I would appreciate confirmation of receipt of this invoice and an expected payment date at your earliest convenience. If you have any questions regarding the services rendered or the invoice details, please do not hesitate to contact me.

Thank you for your prompt attention to this matter.

Sincerely,
[Your Name]
[Your Company]`,
  },
  {
    id: "firm",
    title: "Firm Reminder (30 Days Overdue)",
    content: `Subject: Second Notice: Invoice #3421 - 30 Days Past Due

Dear Ms. Rodriguez,

This is a follow-up to my previous message regarding Invoice #3421 for $3,200, which is now 30 days past due. I have yet to receive payment or a response to my earlier communication.

As outlined in our service agreement, payments are due within 15 days of invoice date. I kindly request that you process this payment within the next 7 business days or contact me to discuss payment arrangements.

I value our business relationship and hope we can resolve this matter promptly.

Regards,
[Your Name]`,
  },
  {
    id: "final",
    title: "Final Notice (60+ Days Overdue)",
    content: `Subject: Final Notice: Invoice #4156 - Immediate Payment Required

Dear Mr. Chen,

Despite multiple attempts to contact you, Invoice #4156 for $8,500 remains unpaid, now 67 days past the due date. This is our final notice before we escalate this matter.

To avoid further action, please remit payment in full within 5 business days of this notice. If you are experiencing financial difficulties, please contact me immediately to discuss a payment plan.

If payment is not received by April 15th, we will be forced to pursue other collection options, which may include reporting to credit agencies and engaging a collections service.

Please treat this matter as urgent.

[Your Name]
[Your Company]`,
  },
  {
    id: "freelancer",
    title: "Freelancer Version (21 Days Overdue)",
    content: `Subject: Following Up: Payment for Logo Design Project

Hey Jamie,

I wanted to check in about the payment for the logo design project we wrapped up last month. Invoice #FL-089 for $850 was due three weeks ago, and I haven't seen it come through yet.

I totally get that accounting departments can be slow sometimes, or maybe it just got lost in the shuffle. Could you check on the status when you get a moment? I've reattached the invoice below just in case.

As a freelancer, timely payments really help me keep the lights on, so I'd really appreciate your help with this.

Let me know if there's anything else you need from my end!

Thanks,
[Your Name]`,
  },
]

export const guideContent = `Writing effective late payment reminders requires balancing professionalism with firmness. Start with a friendly tone for first reminders, as most late payments are simply oversights rather than intentional. Always include the specific invoice number, amount, and original due date to make it easy for the recipient to locate and process the payment.

Timing matters significantly. Send your first reminder within a week of the due date, follow up every 7-14 days, and escalate the tone gradually. Avoid accusatory language that could damage the relationship. Instead, offer solutions like payment plans for clients experiencing difficulties.

Keep your emails concise and action-oriented. Clearly state what you need (payment) and by when. Include your payment details or a direct link to pay. Always end on a professional note that leaves the door open for continued business, unless you're at the final notice stage.

For maximum effectiveness, establish clear payment terms upfront in your contracts and consider offering early payment discounts or implementing late fees as incentives for timely payment.`

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "When should I send my first payment reminder?",
    answer: "Send your first gentle reminder 1-3 days after the payment due date. This gives clients the benefit of the doubt while ensuring the invoice stays top of mind. Many late payments are simply oversights, and a quick friendly reminder often resolves the issue immediately.",
  },
  {
    id: "faq-2",
    question: "How many reminders should I send before taking further action?",
    answer: "A typical escalation sequence includes 3-4 reminders: a friendly reminder at 7 days, a professional follow-up at 14-21 days, a firm reminder at 30 days, and a final notice at 45-60 days. After the final notice, you may need to consider collection services or legal action depending on the amount owed.",
  },
  {
    id: "faq-3",
    question: "Should I charge late fees on overdue invoices?",
    answer: "Late fees can be effective but should be clearly stated in your original contract or invoice terms before applying them. Standard late fees range from 1-2% per month. While they can motivate timely payment, consider waiving them for good clients who have a legitimate reason for the delay to maintain the relationship.",
  },
  {
    id: "faq-4",
    question: "What information should I include in every payment reminder?",
    answer: "Every reminder should include: the invoice number, original amount due, original due date, current amount (including any late fees if applicable), your payment details or a link to pay online, and a clear call to action. This makes it easy for the recipient to quickly locate and process the payment.",
  },
  {
    id: "faq-5",
    question: "How can I prevent late payments in the future?",
    answer: "Prevention strategies include: requiring deposits upfront for large projects, offering early payment discounts (e.g., 2% off if paid within 10 days), sending invoices immediately upon project completion, using automated invoicing software with payment reminders, and clearly communicating payment terms before starting work.",
  },
]

export const relatedToolSlugs = ["invoice-email-generator", "customer-apology-email-generator"]
