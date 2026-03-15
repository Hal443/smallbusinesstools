import type { GeneratorField } from "@/components/tools/generator-card"
import type { Example } from "@/components/tools/example-library"
import type { FAQ } from "@/components/tools/faq-section"

export const generatorFields: GeneratorField[] = [
  {
    id: "jobTitle",
    label: "Job Title",
    type: "text",
    placeholder: "e.g., Senior Marketing Manager",
  },
  {
    id: "department",
    label: "Department",
    type: "select",
    placeholder: "Select department",
    options: [
      { value: "marketing", label: "Marketing" },
      { value: "sales", label: "Sales" },
      { value: "engineering", label: "Engineering" },
      { value: "design", label: "Design" },
      { value: "operations", label: "Operations" },
      { value: "hr", label: "Human Resources" },
      { value: "finance", label: "Finance" },
      { value: "customer-service", label: "Customer Service" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "experienceLevel",
    label: "Experience Level",
    type: "select",
    placeholder: "Select level",
    options: [
      { value: "entry", label: "Entry Level (0-2 years)" },
      { value: "mid", label: "Mid Level (2-5 years)" },
      { value: "senior", label: "Senior (5-10 years)" },
      { value: "lead", label: "Lead/Principal (10+ years)" },
    ],
  },
  {
    id: "employmentType",
    label: "Employment Type",
    type: "select",
    placeholder: "Select type",
    options: [
      { value: "full-time", label: "Full-Time" },
      { value: "part-time", label: "Part-Time" },
      { value: "contract", label: "Contract" },
      { value: "freelance", label: "Freelance" },
    ],
  },
  {
    id: "workLocation",
    label: "Work Location",
    type: "select",
    placeholder: "Select location type",
    options: [
      { value: "remote", label: "Fully Remote" },
      { value: "hybrid", label: "Hybrid" },
      { value: "onsite", label: "On-Site" },
    ],
  },
  {
    id: "keyResponsibilities",
    label: "Key Responsibilities",
    type: "textarea",
    placeholder: "List main duties and responsibilities...",
  },
  {
    id: "requiredSkills",
    label: "Required Skills",
    type: "textarea",
    placeholder: "List must-have skills and qualifications...",
  },
]

export const mockOutput = `Senior Marketing Manager

About the Role
We're looking for a Senior Marketing Manager to lead our brand strategy and drive growth across all marketing channels. In this role, you'll shape how the world sees our company and work closely with our leadership team to achieve ambitious growth targets.

What You'll Do
• Develop and execute comprehensive marketing strategies aligned with business goals
• Lead a team of 4 marketing specialists, providing mentorship and direction
• Manage a $500K annual marketing budget, optimizing spend across channels
• Create compelling campaigns that increase brand awareness and drive customer acquisition
• Analyze marketing performance metrics and adjust strategies based on data insights
• Collaborate with Sales, Product, and Design teams to ensure cohesive messaging

What We're Looking For
• 5+ years of marketing experience, with 2+ years in a leadership role
• Proven track record of developing successful multi-channel marketing campaigns
• Strong analytical skills with experience in marketing analytics tools
• Excellent written and verbal communication skills
• Experience with B2B SaaS marketing preferred
• Bachelor's degree in Marketing, Business, or related field

Nice to Have
• MBA or advanced marketing certification
• Experience with marketing automation platforms (HubSpot, Marketo)
• Background in the technology industry

What We Offer
• Competitive salary: $95,000 - $120,000
• Comprehensive health, dental, and vision insurance
• 401(k) with company match
• Flexible hybrid work arrangement
• Professional development budget
• 20 days PTO plus company holidays`

export const examples: Example[] = [
  {
    id: "software-engineer",
    title: "Software Engineer Job Description",
    content: `Full Stack Software Engineer

About the Role
Join our engineering team to build products that help thousands of small businesses succeed. You'll work across our entire stack, from crafting intuitive user interfaces to designing scalable backend systems.

What You'll Do
• Build and maintain features across our React frontend and Node.js backend
• Design and implement RESTful APIs and database schemas
• Participate in code reviews and contribute to technical documentation
• Collaborate with designers and product managers to deliver great user experiences
• Help improve our development processes and tooling

What We're Looking For
• 3+ years of professional software development experience
• Strong proficiency in JavaScript/TypeScript, React, and Node.js
• Experience with relational databases (PostgreSQL preferred)
• Familiarity with cloud services (AWS or GCP)
• Excellent problem-solving skills and attention to detail
• Strong communication skills and collaborative mindset

What We Offer
• Competitive salary: $110,000 - $140,000
• Equity package
• Fully remote position with flexible hours
• Health, dental, and vision insurance
• $2,000 annual learning budget
• Top-of-the-line equipment`,
  },
  {
    id: "customer-success",
    title: "Customer Success Manager Job Description",
    content: `Customer Success Manager

About the Role
We're looking for a Customer Success Manager who is passionate about helping customers achieve their goals. You'll be the primary point of contact for our mid-market accounts, ensuring they get maximum value from our platform.

What You'll Do
• Manage a portfolio of 50+ mid-market customer accounts
• Conduct onboarding sessions and quarterly business reviews
• Identify upsell and expansion opportunities within your accounts
• Proactively monitor customer health and address concerns before they escalate
• Serve as the voice of the customer internally, sharing feedback with product and engineering
• Maintain detailed records of customer interactions in our CRM

What We're Looking For
• 2-4 years of experience in customer success, account management, or consulting
• Excellent communication and presentation skills
• Strong organizational skills with ability to manage multiple accounts
• Data-driven mindset with experience using success metrics
• Technical aptitude - able to learn and explain software products
• Experience with CRM tools (Salesforce, HubSpot)

What We Offer
• Base salary: $70,000 - $85,000 plus performance bonus
• Hybrid work arrangement (2 days in-office)
• Comprehensive benefits package
• Career growth opportunities
• Collaborative, supportive team culture`,
  },
  {
    id: "office-manager",
    title: "Office Manager Job Description",
    content: `Office Manager

About the Role
We're seeking an organized, proactive Office Manager to keep our growing team running smoothly. You'll oversee daily office operations, support our leadership team, and help create a workplace where people love to come to work.

What You'll Do
• Manage day-to-day office operations, including supplies, vendors, and facilities
• Coordinate company events, team lunches, and office celebrations
• Support executive team with scheduling, travel arrangements, and administrative tasks
• Oversee office budget and track expenses
• Welcome visitors and manage front desk responsibilities
• Help onboard new employees and maintain office documentation

What We're Looking For
• 2+ years of office management or administrative experience
• Exceptional organizational skills and attention to detail
• Strong written and verbal communication abilities
• Proficiency with Google Workspace and Microsoft Office
• Ability to multitask and prioritize in a fast-paced environment
• Positive attitude and problem-solving mindset

What We Offer
• Salary: $50,000 - $60,000
• Health and dental insurance
• 15 days PTO
• On-site role in our downtown Chicago office
• Fun, collaborative team environment
• Room to grow with a fast-growing company`,
  },
]

export const guideContent = `A great job description does more than list requirements - it sells the opportunity to the right candidates while filtering out poor fits. Start with a compelling opening that explains why this role matters and what impact the person will have.

Structure your job description clearly with distinct sections: role overview, responsibilities, requirements, and benefits. Use bullet points for easy scanning. Be specific about what the person will actually do day-to-day, not just vague descriptions of the department's function.

Separate "must-haves" from "nice-to-haves" in your requirements. Research shows that women and underrepresented groups often won't apply unless they meet 100% of listed qualifications, while men typically apply at 60%. Being clear about what's truly required versus preferred helps attract a more diverse candidate pool.

Include salary range and benefits information. Jobs that list compensation receive significantly more applications. Be transparent about work location (remote, hybrid, on-site) and any other factors that might influence a candidate's decision.`

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "How long should a job description be?",
    answer: "Aim for 400-800 words. Job descriptions that are too short lack the detail candidates need to determine fit, while those over 1,000 words see significantly lower application rates. Focus on the most important information: what the person will do, what you're looking for, and what you offer. Cut generic corporate language that doesn't add value.",
  },
  {
    id: "faq-2",
    question: "Should I include salary information in the job description?",
    answer: "Yes, whenever possible. Job postings that include salary ranges receive up to 30% more applications. Many states and cities now require salary transparency by law. If you can't list exact figures, at least provide a range. Being transparent about compensation saves time for both you and candidates by ensuring expectations are aligned from the start.",
  },
  {
    id: "faq-3",
    question: "How do I write inclusive job descriptions?",
    answer: "Use gender-neutral language and avoid masculine-coded words like 'ninja,' 'rockstar,' or 'aggressive.' Focus on skills and outcomes rather than years of experience where possible. Clearly distinguish requirements from preferences. Include a diversity statement and mention any inclusive benefits or ERGs. Consider using tools that analyze job descriptions for biased language.",
  },
]

export const relatedToolSlugs = ["business-slogan-generator", "invoice-email-generator"]
