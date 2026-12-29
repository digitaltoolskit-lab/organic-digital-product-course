export const support = {
  email: "protoolskit@gmail.com",
  whatsapp: "https://wa.me/918073817252",
  phone: "+91 80738 17252",
};

export const pages = {
  "about-us": "About Us",
  "contact-us": "Contact Us",
  "privacy-policy": "Privacy Policy",
  "terms-and-conditions": "Terms & Conditions",
  "refund-policy": "Refund & Cancellation Policy",
  "delivery-policy": "Shipping & Digital Delivery Policy",
  "cookie-policy": "Cookie Policy",
};

export const topics = {
  create: "Create your product",
  promote: "Find your audience",
  sell: "Turn interest into sales",
};

export type Post = {
  slug: string;
  title: string;
  summary: string;
  topic: keyof typeof topics;
  category: string;
  cover: string;
  tint: string;
  steps: string[];
};

export const posts = [
  {
    slug: "choose-your-first-digital-product",
    title: "How to choose your first digital product",
    summary:
      "Turn a recurring question into a small, useful download. Use a simple scorecard to choose between an e-book, a template and a checklist.",
    topic: "create",
    category: "Getting started",
    cover: "blueprint",
    tint: "#dbf3cf",
    steps: ["Find a problem", "Pick a format", "Test a sample"],
  },
  {
    slug: "write-an-ebook",
    title: "How to write an e-book readers can finish",
    summary:
      "Outline a short, practical PDF, write the first exercise and test the finished file on a phone.",
    topic: "create",
    category: "E-books",
    cover: "ebook-writing",
    tint: "#ece4ff",
    steps: ["Outline", "Write", "Export PDF"],
  },
  {
    slug: "sell-editable-templates",
    title: "How to package editable templates for sale",
    summary:
      "Give buyers a clean master file, a worked example and instructions they can follow without a call.",
    topic: "create",
    category: "Templates",
    cover: "templates-downloads",
    tint: "#ffead9",
    steps: ["Clean copy", "Example", "Start here"],
  },
  {
    slug: "price-a-digital-download",
    title: "How to price a digital download in rupees",
    summary:
      "Compare two prices with a worked example that includes fees, refunds and the time you spend helping buyers.",
    topic: "create",
    category: "Pricing",
    cover: "scaling",
    tint: "#d9f4ec",
    steps: ["Set a price", "Count costs", "Compare"],
  },
  {
    slug: "instagram-content-for-ebook-sales",
    title: "A seven-day Instagram plan for your e-book",
    summary:
      "Use a single chapter to make a week of useful posts, from a short demonstration to a clear invitation to buy.",
    topic: "promote",
    category: "Instagram",
    cover: "instagram",
    tint: "#fce2ed",
    steps: ["Show a page", "Teach a skill", "Invite replies"],
  },
  {
    slug: "seo-for-digital-products",
    title: "SEO for digital products in five practical steps",
    summary:
      "Use the words your buyers search for, build a helpful product page and check the path from a guide to your offer.",
    topic: "promote",
    category: "Organic search",
    cover: "google-ads-seo",
    tint: "#d5f2f3",
    steps: ["Search intent", "Useful page", "Clear links"],
  },
  {
    slug: "youtube-product-demo",
    title: "Film a two-minute product demo with your phone",
    summary: "Plan a short YouTube walkthrough that shows exactly how a buyer would use your file.",
    topic: "promote",
    category: "YouTube",
    cover: "youtube",
    tint: "#ffe1d9",
    steps: ["Show result", "Record steps", "Add a link"],
  },
  {
    slug: "whatsapp-buyer-messages",
    title: "WhatsApp replies for digital product enquiries",
    summary:
      "Answer questions about price, language and delivery with friendly English and Hinglish examples.",
    topic: "sell",
    category: "WhatsApp",
    cover: "whatsapp-telegram",
    tint: "#d7f5df",
    steps: ["Understand", "Show sample", "Send details"],
  },
  {
    slug: "digital-product-sales-page",
    title: "Write a sales page that answers buyer questions",
    summary:
      "Build an offer around a real preview, an honest list of what is included and one clear next step.",
    topic: "sell",
    category: "Copywriting",
    cover: "copywriting",
    tint: "#e4e6ff",
    steps: ["Promise", "Preview", "Offer"],
  },
  {
    slug: "digital-download-delivery",
    title: "A delivery checklist for selling PDF downloads",
    summary:
      "Walk through the journey from order confirmation to opening a PDF, including missing emails and expired links.",
    topic: "sell",
    category: "Delivery",
    cover: "automation",
    tint: "#e0eaff",
    steps: ["Verify order", "Send access", "Test the file"],
  },
] as const satisfies readonly Post[];
export type Slug = (typeof posts)[number]["slug"];
