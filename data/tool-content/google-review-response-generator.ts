import type { GeneratorField } from "@/components/tools/generator-card"
import type { Example } from "@/components/tools/example-library"
import type { FAQ } from "@/components/tools/faq-section"

export const generatorFields: GeneratorField[] = [
  {
    id: "reviewType",
    label: "Review Type",
    type: "select",
    placeholder: "Select review type",
    options: [
      { value: "positive", label: "Positive (4-5 stars)" },
      { value: "neutral", label: "Neutral (3 stars)" },
      { value: "negative", label: "Negative (1-2 stars)" },
    ],
  },
  {
    id: "businessType",
    label: "Business Type",
    type: "select",
    placeholder: "Select business type",
    options: [
      { value: "restaurant", label: "Restaurant/Cafe" },
      { value: "retail", label: "Retail Store" },
      { value: "service", label: "Service Business" },
      { value: "healthcare", label: "Healthcare" },
      { value: "hospitality", label: "Hotel/Hospitality" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "tone",
    label: "Response Tone",
    type: "select",
    placeholder: "Select tone",
    options: [
      { value: "warm", label: "Warm & Personal" },
      { value: "professional", label: "Professional" },
      { value: "enthusiastic", label: "Enthusiastic" },
    ],
  },
  {
    id: "reviewContent",
    label: "Original Review Text",
    type: "textarea",
    placeholder: "Paste the customer's review here...",
  },
  {
    id: "customerName",
    label: "Customer Name",
    type: "text",
    placeholder: "e.g., Sarah M.",
  },
]

export const mockOutput = `Thank you so much for taking the time to share your experience, Sarah! We're thrilled to hear that you enjoyed your visit to our cafe.

Your kind words about our staff made our day - we'll be sure to pass along your compliments to the team. They work hard to create a welcoming atmosphere for every guest.

We're delighted that you loved our new seasonal latte! It's quickly becoming a customer favorite, and we're so glad it hit the spot for you.

We can't wait to welcome you back soon. Next time you're in, ask about our loyalty program - we'd love to thank you for your continued support!

Warmly,
The [Business Name] Team`

export const examples: Example[] = [
  {
    id: "positive-restaurant",
    title: "Positive Restaurant Review Response",
    content: `Wow, thank you so much for this wonderful review, Michael! Reading your kind words absolutely made our team's day.

We're so happy to hear that your anniversary dinner was everything you hoped for. Special occasions deserve special experiences, and we're honored you chose to celebrate with us.

Chef Martinez will be thrilled to know you enjoyed the salmon - it's one of his personal favorites too! And we agree, our sunset views are pretty magical.

We'd love to help you celebrate many more milestones. Thank you for being such a valued guest, and we hope to see you again soon!

With gratitude,
The Oceanview Bistro Team`,
  },
  {
    id: "neutral-service",
    title: "Neutral Service Business Response",
    content: `Hi Jennifer, thank you for taking the time to share your feedback about your recent visit to our salon.

We're glad to hear that you were pleased with your haircut results - Maria is indeed one of our most talented stylists!

We sincerely apologize for the wait time you experienced. You're absolutely right that 20 minutes is longer than it should be, and we're actively working on improving our scheduling system to prevent this in the future.

We truly value your honest feedback as it helps us improve. We'd love the opportunity to provide you with a better experience next time. Please mention this review when booking your next appointment, and we'll ensure you're seen promptly.

Thank you again,
The Style Studio Team`,
  },
  {
    id: "negative-retail",
    title: "Negative Retail Store Response",
    content: `Dear Alex, thank you for bringing this to our attention, and we sincerely apologize for your disappointing experience.

You're right to expect better - arriving at a store to find the advertised product out of stock is frustrating, and having difficulty finding assistance only makes it worse. This is not the standard we hold ourselves to.

I'd like to personally make this right. I've asked our store manager, David, to reserve the item you were looking for and reach out to you directly about a convenient pickup time. We'd also like to offer you a 20% discount for the inconvenience.

Please feel free to contact me directly at manager@store.com if there's anything else I can do.

We hope you'll give us another chance to earn back your trust.

Sincerely,
Rachel Chen, Regional Manager`,
  },
]

export const guideContent = `Responding to Google reviews is one of the most visible ways to demonstrate your commitment to customer service. Every response is public, so you're not just talking to the reviewer - you're showing potential customers how you treat people.

For positive reviews, express genuine gratitude and personalize your response by mentioning specific details from their review. This shows you actually read it and care about their experience. Invite them back and consider mentioning any loyalty programs or upcoming events.

For negative reviews, resist the urge to be defensive. Start by thanking them for their feedback, acknowledge their frustration, and apologize for the specific issue they experienced. Offer a concrete solution or way to make it right, and provide a way to continue the conversation offline. Never argue publicly or make excuses.

Respond promptly - ideally within 24-48 hours. Quick responses show you're attentive and care about customer feedback. Keep responses concise but warm, and always sign off with your name or business name to add a personal touch.`

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "Should I respond to every Google review?",
    answer: "Yes, aim to respond to every review - both positive and negative. Responding to positive reviews shows appreciation and encourages loyalty. Responding to negative reviews demonstrates accountability and can actually improve your reputation. Studies show that businesses that respond to reviews are seen as 1.7x more trustworthy than those that don't.",
  },
  {
    id: "faq-2",
    question: "How do I handle fake or unfair negative reviews?",
    answer: "First, respond professionally as if it were genuine - potential customers will see your professional handling of criticism. If you believe a review violates Google's policies (fake reviews, conflicts of interest, off-topic content), you can flag it for removal through Google Business Profile. However, Google rarely removes reviews, so focus on responding well and encouraging more positive reviews to outweigh any unfair ones.",
  },
  {
    id: "faq-3",
    question: "How quickly should I respond to reviews?",
    answer: "Aim to respond within 24-48 hours, especially for negative reviews. Quick responses show you're attentive and take customer feedback seriously. For negative reviews, a prompt response can prevent further damage and shows the unhappy customer (and everyone watching) that you care about making things right.",
  },
]

export const relatedToolSlugs = ["customer-apology-email-generator", "business-slogan-generator"]
