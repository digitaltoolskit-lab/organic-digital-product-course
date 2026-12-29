import type { pages } from "./catalog";

type Info = {
  summary: string;
  sections: [string, string, ...string[]][];
  links: (keyof typeof pages | "blog")[];
};

export const info: Record<keyof typeof pages, Info> = {
  "about-us": {
    summary:
      "Pro Tools Kit helps first-time creators turn what they know into useful digital products and reach buyers through organic channels.",
    sections: [
      [
        "Who we write for",
        "Our guides are for students, freelancers, educators and small business owners working on a first digital product. You might have a skill you teach regularly, a template you use at work or a question your customers keep asking.",
      ],
      [
        "What you can learn",
        "Start by choosing a problem and testing a small sample. From there, learn how to write an e-book, design a template, explain its value, set a price and help customers use the file. Our main focus is organic discovery through useful content, search and conversations with buyers.",
      ],
      [
        "What’s in the library",
        "The main bundle features 20 PDF e-books and 30 bonus resources. The collection includes English and Hinglish material. Check the language label and free preview on each title before choosing. The blog is free to read without signing in.",
      ],
      [
        "How to get started",
        "Open the bundle on the homepage, pick a topic and read the free sample. If you are still choosing an idea, begin with the first guide on our blog. The calculator and animated Sales Inbox are illustrations. Your results depend on your product, audience and work.",
      ],
    ],
    links: ["blog", "contact-us"],
  },
  "contact-us": {
    summary:
      "Ask Pro Tools Kit about an e-book, a language edition, a preview or a digital file. Choose email or WhatsApp to reach us directly.",
    sections: [
      [
        "Choosing a product",
        "Tell us the title or product number, the language you prefer and what you want to make. If you are comparing two guides, include both names so we can point you to the right previews.",
      ],
      [
        "Trouble opening a page or file",
        "Include the page address, device, browser or PDF reader, and a short description of what happened. A cropped screenshot can help. Hide names, addresses and other private details first.",
      ],
      [
        "Orders, refunds and privacy",
        "Use email for a private request. Include a reference if you have one, the date and a short description of the issue. The current checkout is a preview and does not collect payments. Never send a password, card number, UPI PIN or one-time code.",
      ],
    ],
    links: ["delivery-policy", "refund-policy", "privacy-policy"],
  },
  "privacy-policy": {
    summary:
      "Learn what information is involved when you browse Pro Tools Kit, use the checkout preview or contact us, and how to make a privacy request.",
    sections: [
      [
        "Browsing and site operation",
        "You can read the blog and free samples without an account. Your browser sends technical information such as an IP address, browser type and requested page to the hosting provider to retrieve content. The provider may process request logs to maintain performance and prevent abuse.",
      ],
      [
        "Previews and estimates",
        "The profit calculator runs in your browser. The animated inbox uses fictional examples. The public checkout is a review preview. Please use sample details. The preview form does not submit your name, phone number or email to a payment provider or order database.",
      ],
      [
        "Contacting support",
        "When you send a message, we receive the contact details and information you choose to share. We use them to understand the request, reply and follow up on the issue. Include only what we need to help you.",
      ],
      [
        "Services involved",
        "The site requests fonts from Google Fonts. Email is handled through Gmail. Choosing WhatsApp opens a service operated by WhatsApp. Those providers process information under their own policies. You can choose email instead of opening WhatsApp.",
      ],
      [
        "Retention and your choices",
        "Support messages may remain in the relevant mailbox or message history after a conversation. Contact us to ask what information we hold, request a correction or deletion, or raise a concern. We may need to confirm that the request comes from the person concerned. Some records may need to be retained to handle a dispute or meet an applicable obligation.",
      ],
      [
        "Changes to this notice",
        "This notice describes the current preview site. Check this page again when payment, delivery or other services become available for updated details about those services.",
      ],
    ],
    links: ["cookie-policy", "contact-us"],
  },
  "terms-and-conditions": {
    summary:
      "These terms cover the Pro Tools Kit website, free blog, e-book previews, calculator and checkout preview.",
    sections: [
      [
        "Using the site",
        "Use the site for lawful purposes. Respect other people’s privacy, the rights of content owners and access restrictions. Please report a broken link or a file that appears to have been shared in error.",
      ],
      [
        "Educational material",
        "Our content is for learning. Example messages, revenue figures, calculator outputs and animated sales are illustrations. We cannot guarantee a level of traffic, sales, profit or income. Check that a method suits your own situation before using it.",
      ],
      [
        "Content and permitted use",
        "You may read public guides, share their links and use the lessons to develop your own work. Reading a sample does not give permission to reproduce, repackage or sell the underlying files. Check the specific licence for any resource you want to edit, distribute or resell.",
      ],
      [
        "Prices and checkout",
        "Prices are displayed in Indian rupees. The main bundle is advertised as a one-time purchase. Add-ons are separate selections and affect the displayed total. The current checkout lets you review a selection. It cannot take a payment, complete a purchase or unlock paid files.",
      ],
      [
        "Other services",
        "Examples may refer to independent tools and platforms. Check their own pricing, terms and access requirements before signing up. A mention of a service does not mean it sponsors Pro Tools Kit.",
      ],
      [
        "Questions and updates",
        "Use Contact Us for questions about these terms or a specific resource. This page describes the current service and may be updated as features change. Nothing here limits rights that cannot be excluded under applicable law.",
      ],
    ],
    links: ["privacy-policy", "refund-policy", "delivery-policy"],
  },
  "refund-policy": {
    summary:
      "Find out how to cancel a checkout preview and how to report an unexpected charge, a duplicate transaction or a missing download.",
    sections: [
      [
        "Cancel a preview",
        "The current checkout does not collect money. Remove an add-on from the summary, close the review window or leave checkout to stop. A preview total or pending test reference is not a payment receipt. There is no subscription to cancel.",
      ],
      [
        "If you see an unexpected charge",
        "Do not pay a second time to try to unlock a file. Check the merchant name and payment status in your payment app, then contact us privately with the date, amount and a masked transaction reference. For an unrecognised transaction, contact your payment provider directly as well.",
      ],
      [
        "Duplicate payments or a missing product",
        "If you have a receipt associated with Pro Tools Kit, tell us which product you expected, what you received and whether you see more than one completed charge. For a damaged file, include the filename and error message. Please hide any unrelated financial information.",
      ],
      [
        "How to request a review",
        "Email us with the subject “Refund or cancellation request” and the details above. We can check the reference and discuss the next step with you. A message alone does not confirm a refund. Any applicable consumer rights remain unaffected.",
      ],
    ],
    links: ["contact-us", "delivery-policy", "terms-and-conditions"],
  },
  "delivery-policy": {
    summary:
      "Pro Tools Kit offers digital resources. Read how to open free previews, what digital delivery means and where to get file support.",
    sections: [
      [
        "Digital products only",
        "The guides are electronic files. No printed book, parcel or physical item is shipped. There is no courier, shipping fee, postal tracking number or delivery address required for the digital bundle.",
      ],
      [
        "Free previews",
        "Go to the e-book bundle and select “Read 6 free pages” on a title. Choose a language where available and use the arrows or thumbnails to navigate. The preview opens in your browser and does not require a purchase.",
      ],
      [
        "Order and delivery status",
        "The checkout currently shows a preview. It does not charge you, send paid files or issue a download link. Email delivery is planned for verified purchases when live checkout is available. A pending order does not unlock a product.",
      ],
      [
        "Opening a file",
        "For a PDF, use a current browser or PDF reader. For a ZIP archive, save the complete file before extracting it. Check the language and filename, then keep a private backup of files you are authorised to use.",
      ],
      [
        "If you need help",
        "If an expected message is missing, check spam and promotions. If a link fails, contact us with the product name and a reference if available. Do not post private access links or receipts in public comments.",
      ],
    ],
    links: ["contact-us", "refund-policy"],
  },
  "cookie-policy": {
    summary:
      "See how the current Pro Tools Kit site uses browser storage, how external services work and how to clear site data.",
    sections: [
      [
        "Cookies and tab storage",
        "A cookie is a small value a browser can send back to a site. Session storage keeps information for a particular tab and can help restore a selection after a refresh. Clearing either can interrupt an active session.",
      ],
      [
        "The public site",
        "The public blog and policy pages can be read without signing in or accepting advertising cookies. The current public site code does not set marketing or analytics cookies. The hosting service may use technical cookies for security or traffic management.",
      ],
      [
        "Checkout sessions",
        "The public checkout is a preview. In the separate local test checkout, a session cookie and tab storage help keep product choices and pending references together during testing. The test session expires after 24 hours. Contact form values are not saved in that tab storage.",
      ],
      [
        "External services",
        "Your browser requests fonts from Google Fonts. When you follow a WhatsApp link or open your email provider, the service you choose may use its own cookies and storage. Its settings apply there.",
      ],
      [
        "Managing site data",
        "Open your browser’s privacy or site settings, find this site and choose the option to clear cookies and site data. Close the related tabs to end tab storage. This may remove choices you made in a preview. Clearing browser data does not delete an email or chat you have already sent.",
      ],
    ],
    links: ["privacy-policy", "contact-us"],
  },
};
