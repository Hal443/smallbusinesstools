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
      { value: "formal", label: "Formal" },
      { value: "friendly", label: "Friendly" },
      { value: "brief", label: "Brief & Direct" },
    ],
  },
  {
    id: "invoiceNumber",
    label: "Invoice Number",
    type: "text",
    placeholder: "e.g., INV-2024-001",
  },
  {
    id: "amount",
    label: "Invoice Amount ($)",
    type: "text",
    placeholder: "e.g., 3,500",
  },
  {
    id: "dueDate",
    label: "Due Date",
    type: "text",
    placeholder: "e.g., March 30, 2024",
  },
  {
    id: "projectDescription",
    label: "Project/Service Description",
    type: "textarea",
    placeholder: "Brief description of the work completed...",
  },
  {
    id: "paymentMethods",
    label: "Accepted Payment Methods",
    type: "text",
    placeholder: "e.g., Bank transfer, credit card, PayPal",
  },
]

export const mockOutput = `Subject: Invoice #INV-2024-001 for Website Development Project

Dear Sarah,

Thank you for the opportunity to work on your website development project. Please find attached Invoice #INV-2024-001 for $3,500.

Invoice Details:
- Invoice Number: INV-2024-001
- Amount Due: $3,500.00
- Due Date: March 30, 2024
- Project: Website Development & Design

Payment can be made via bank transfer, credit card, or PayPal. Our payment details are included in the attached invoice.

If you have any questions about this invoice or need any clarification, please don't hesitate to reach out. I'm happy to help.

Thank you for your business!

Best regards,
[Your Name]`

export const examples: Example[] = [
  {
    id: "formal",
    title: "Formal Business Invoice Email",
    content: `Subject: Invoice #2024-0892 - Marketing Consulting Services

Dear Mr. Anderson,

Please find attached Invoice #2024-0892 for the marketing consulting services provided during February 2024.

Invoice Summary:
- Invoice Number: 2024-0892
- Total Amount: $4,200.00
- Payment Due: March 15, 2024

Services rendered include strategic marketing consultation, competitor analysis, and brand positioning recommendations as outlined in our service agreement dated January 5, 2024.

Payment may be remitted via wire transfer to the bank account specified in the invoice, or by check made payable to Anderson Marketing Group.

Should you require any additional documentation or have questions regarding this invoice, please contact our accounting department at accounting@company.com.

We appreciate your continued partnership.

Respectfully,
[Your Name]
Senior Consultant`,
  },
  {
    id: "friendly",
    title: "Friendly Small Business Invoice",
    content: `Subject: Your Invoice for the Logo Design Project

Hi Jennifer!

I've just finished up the final touches on your logo design project, and I'm thrilled with how it turned out! I've attached the invoice for our work together.

Here are the details:
- Invoice #: LD-0456
- Total: $850
- Due by: April 10, 2024

The invoice includes all three logo variations we discussed, plus the brand color palette and typography guide.

I accept payment via Venmo (@designstudio), PayPal, or good old-fashioned check if you prefer. Whatever works best for you!

Let me know if you have any questions, and thanks again for choosing me for this project. It was such a fun one!

Cheers,
[Your Name]`,
  },
  {
    id: "brief",
    title: "Brief Professional Invoice",
    content: `Subject: Invoice Attached - Project Complete

Hi Team,

The quarterly maintenance work is complete. Invoice #QM-2024-Q1 for $1,800 is attached.

Due date: March 25, 2024
Payment: Bank transfer or credit card (details in invoice)

Let me know if you need anything else.

Thanks,
[Your Name]`,
  },
]

export const guideContent = `A well-crafted invoice email sets the tone for prompt payment and maintains professional relationships. Start by clearly stating the purpose of your email in the subject line - include the invoice number and a brief reference to the project or service.

In the body, provide a concise summary of the key invoice details: the invoice number, amount due, and payment deadline. Reference the specific work completed to remind the client of the value they received. This connection between payment request and delivered value encourages timely payment.

Always include clear payment instructions. Specify which payment methods you accept and include any necessary account details or payment links. Making it easy to pay reduces friction and delays.

End on a positive note that invites questions and reinforces the professional relationship. Thank the client for their business and express openness to addressing any concerns about the invoice.`

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "When should I send the invoice email?",
    answer: "Send your invoice email immediately upon project completion or service delivery, or according to your agreed billing schedule. For milestone-based projects, send invoices at each completed milestone. The sooner you invoice, the sooner you get paid. Delaying invoicing can signal that payment isn't urgent.",
  },
  {
    id: "faq-2",
    question: "Should I attach the invoice or include details in the email body?",
    answer: "Do both. Attach a properly formatted PDF invoice for their records and accounting, but also summarize the key details (invoice number, amount, due date) in the email body. This ensures the recipient has the essential information even if they don't immediately open the attachment.",
  },
  {
    id: "faq-3",
    question: "How do I handle invoice emails for recurring services?",
    answer: "For recurring invoices, maintain consistency in your email format so clients know what to expect. Reference the billing period clearly, note any changes from previous invoices, and consider setting up automated invoice emails through your accounting software to ensure timely delivery each billing cycle.",
  },
]

export const relatedToolSlugs = ["late-payment-reminder-email-generator", "customer-apology-email-generator"]
