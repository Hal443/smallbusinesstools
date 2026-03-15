import type { GeneratorField } from "@/components/tools/generator-card"
import type { Example } from "@/components/tools/example-library"
import type { FAQ } from "@/components/tools/faq-section"

export const generatorFields: GeneratorField[] = [
  {
    id: "businessName",
    label: "Business Name",
    type: "text",
    placeholder: "e.g., Sunrise Bakery",
  },
  {
    id: "industry",
    label: "Industry",
    type: "select",
    placeholder: "Select industry",
    options: [
      { value: "food", label: "Food & Beverage" },
      { value: "retail", label: "Retail" },
      { value: "technology", label: "Technology" },
      { value: "health", label: "Health & Wellness" },
      { value: "finance", label: "Finance" },
      { value: "creative", label: "Creative Services" },
      { value: "education", label: "Education" },
      { value: "home", label: "Home Services" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "style",
    label: "Slogan Style",
    type: "select",
    placeholder: "Select style",
    options: [
      { value: "clever", label: "Clever & Witty" },
      { value: "professional", label: "Professional & Trustworthy" },
      { value: "friendly", label: "Warm & Friendly" },
      { value: "bold", label: "Bold & Confident" },
      { value: "simple", label: "Simple & Direct" },
    ],
  },
  {
    id: "targetAudience",
    label: "Target Audience",
    type: "text",
    placeholder: "e.g., busy parents, young professionals, health-conscious consumers",
  },
  {
    id: "uniqueValue",
    label: "What Makes You Different?",
    type: "textarea",
    placeholder: "Describe your unique selling point, values, or what sets you apart from competitors...",
  },
  {
    id: "keywords",
    label: "Keywords to Include (Optional)",
    type: "text",
    placeholder: "e.g., fresh, local, innovative, trusted",
  },
]

export const mockOutput = `Here are 5 slogan options for Sunrise Bakery:

1. "Fresh From Our Ovens, Straight to Your Heart"
   A warm, emotional appeal that emphasizes freshness and the comfort of baked goods.

2. "Where Every Morning Starts Sweet"
   Connects the bakery name to the daily ritual of starting the day right.

3. "Baked with Love, Served with Smiles"
   Classic bakery messaging that emphasizes care and customer experience.

4. "Your Neighborhood's Favorite Way to Rise and Shine"
   Plays on the bakery name while emphasizing community connection.

5. "Crafted Fresh Daily. Enjoyed Even Faster."
   Highlights freshness with a touch of humor about how quickly the products disappear.`

export const examples: Example[] = [
  {
    id: "tech-startup",
    title: "Technology Startup Slogans",
    content: `Business: CloudSync Solutions (B2B data integration platform)
Target: Enterprise IT decision-makers

Generated Slogans:

1. "Connect Everything. Complicate Nothing."
   Clean contrast that addresses the main pain point of complex integrations.

2. "Your Data, Finally in Sync"
   Simple, direct, and speaks to the core product value.

3. "Integration Made Intelligent"
   Positions the product as modern and AI-enhanced.

4. "Where Your Systems Come Together"
   Friendly, approachable positioning for technical buyers.

5. "Seamless Connections. Powerful Results."
   Benefit-focused messaging that emphasizes outcomes.`,
  },
  {
    id: "local-restaurant",
    title: "Local Restaurant Slogans",
    content: `Business: The Rustic Table (farm-to-table restaurant)
Target: Food enthusiasts, health-conscious diners

Generated Slogans:

1. "Farm Fresh. Fork Ready."
   Punchy alliteration that emphasizes the farm-to-table concept.

2. "Where the Farm Meets Your Family"
   Warm positioning that connects local sourcing to community.

3. "Taste the Difference Local Makes"
   Benefit-driven slogan that challenges customers to compare.

4. "Honest Food. Honestly Delicious."
   Simple repetition technique that builds trust.

5. "From Our Local Farms to Your Favorite Table"
   Tells the complete farm-to-table story in one line.`,
  },
  {
    id: "fitness-studio",
    title: "Fitness Studio Slogans",
    content: `Business: Peak Performance Gym
Target: Motivated professionals, fitness enthusiasts

Generated Slogans:

1. "Rise to Your Peak"
   Aspirational messaging that incorporates the brand name.

2. "Strength Starts Here"
   Simple, bold statement with alliteration.

3. "Your Best Self is Waiting"
   Motivational and personal, focuses on transformation.

4. "Train Hard. Live Strong."
   Classic fitness messaging with parallel structure.

5. "Where Goals Become Gains"
   Speaks to the fitness audience in their language.`,
  },
]

export const guideContent = `A great slogan is short, memorable, and captures the essence of your brand. The best slogans are typically 3-7 words and use simple language that anyone can understand. Avoid jargon, technical terms, or words that require explanation.

Use literary techniques to make your slogan stick. Alliteration (repeating first letters), rhyme, parallelism (similar structure), and contrast all help make phrases more memorable. Think "Maybe she's born with it. Maybe it's Maybelline" or "Melts in your mouth, not in your hands."

Your slogan should communicate a benefit or emotion, not just describe what you do. "We sell insurance" tells people nothing about why they should choose you. "You're in good hands" communicates trust and security. Focus on how you make customers feel or what outcome you help them achieve.

Test your slogan candidates with real people outside your company. What seems clever to you might be confusing to others. Ask people what they think your company does based on the slogan alone. If they can't guess, the slogan isn't doing its job.`

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "What makes a slogan effective?",
    answer: "An effective slogan is memorable, meaningful, and differentiating. It should be short enough to remember (3-7 words ideal), communicate something valuable about your brand, and set you apart from competitors. The best slogans evoke emotion or paint a picture rather than simply stating facts. They also sound natural when spoken aloud and work across different contexts (website, signage, ads).",
  },
  {
    id: "faq-2",
    question: "Should my slogan include my company name?",
    answer: "It depends on your brand recognition. New businesses often benefit from including their name to build awareness. Established brands can use standalone slogans since their name is already known. If your company name is descriptive of what you do, you might not need it in the slogan. Test both versions and see which feels more complete and memorable.",
  },
  {
    id: "faq-3",
    question: "How do I know if my slogan is original?",
    answer: "Google your slogan candidates in quotes to check for existing usage. Search the USPTO trademark database (tmsearch.uspto.gov) to check for registered trademarks. Also search domain names and social media handles. Even if a phrase isn't trademarked, avoid slogans already strongly associated with other brands to prevent confusion and potential legal issues.",
  },
]

export const relatedToolSlugs = ["google-review-response-generator", "job-description-generator"]
