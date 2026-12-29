import type { Slug } from "./catalog";

export type Guide = {
  intro: string;
  sections: [string, string, ...string[]][];
  exercise: string;
  related: [Slug, Slug];
};

export const guides: Record<Slug, Guide> = {
  "choose-your-first-digital-product": {
    intro:
      "Imagine you run a home bakery. Three other bakers have asked how you keep track of orders that come in through WhatsApp. You could write a book about running a bakery. You could also share the one sheet that stops a Saturday order from going missing. Which would you make first?",
    sections: [
      [
        "Collect questions in the buyer’s words",
        "Look through your own recent conversations. Write down five questions without copying anyone’s name or contact details. Keep the original language. “How do I know who still owes a deposit?” is more useful than “people need business help.” It gives you a task and a way to tell when the task is done.",
        "For each question, add a note about what the person does today. A baker who checks three chats and a notebook every evening already spends time on this problem. Ask what went wrong the last time an order changed.",
      ],
      [
        "Match the format to the task",
        "An e-book works when the reader has a decision to understand. A short guide could explain how to choose a deposit policy and talk through exceptions. A checklist works when the reader knows the process but misses steps on a busy day. A template works when the same information must be captured repeatedly.",
        "In our example, a sheet with columns for delivery date, order, total, deposit and balance can answer the question in seconds. Include one filled row so a new user can recognise a correct result.",
      ],
      [
        "Score three ideas before building",
        "Give each idea one point for every yes. Have two people raised the question independently? Can you show the result in one screenshot? Can a buyer use it in ten minutes? Can you build a working sample this weekend?",
        "Suppose the tracker scores four, a cake handover checklist scores three and a bakery handbook scores one. Start with the tracker. These scores describe how easy it is to run a test. Only a buyer can tell you if the result is worth paying for.",
      ],
      [
        "Put a tiny sample in someone’s hands",
        "Make a copy with fictional orders. Ask a baker to enter a ₹900 order with a ₹300 deposit, then find the remaining balance. Let them work without coaching. If they hunt for the right column, rename it. If they use a phone, watch whether they can see the amount and delivery date together.",
        "“What would you use this for tomorrow?” usually gives you a more useful answer than “Do you like it?” Listen for a specific job. A request to use the sheet on the next order is a reason to keep testing.",
      ],
      [
        "Write the smallest honest offer",
        "“A mobile-friendly order tracker for home bakers. Enter the total and deposit to see the balance due. Includes a blank sheet, a worked example and a one-page setup guide.”",
        "Show the sample, name the app buyers need and state the price before asking them to buy. If your testers keep asking for a printable version, make that your next experiment.",
      ],
    ],
    exercise:
      "Write down three real questions. Score the possible downloads out of four, then send a sample of the strongest one to a willing tester.",
    related: ["sell-editable-templates", "price-a-digital-download"],
  },
  "write-an-ebook": {
    intro:
      "A reader who buys a guide to their first freelance proposal wants to press Send. Put that moment at the end of your outline. Work backwards from it and every chapter has a job.",
    sections: [
      [
        "Define the last page first",
        "Write the sentence a reader should be able to say after closing the PDF. For example, “I have a one-page proposal with a clear scope, a price and a next step.” Sketch that completed proposal before you write a welcome page.",
        "Now label the parts a beginner might struggle with. A client brief becomes a short problem statement. The list of requests becomes a scope. A deadline becomes a delivery schedule. Those transformations give you a table of contents.",
      ],
      [
        "Teach one move per chapter",
        "Use a repeatable rhythm. Show a common mistake, explain the consequence, demonstrate a better version and give the reader space to try it. Keep the same fictional client throughout so readers can see the document take shape.",
        "“I’ll manage your social media” leaves the amount of work unclear. “I’ll write four captions and deliver four square graphics by Friday, with one round of edits” gives both sides something concrete to check.",
        "Ask the reader to replace one vague promise in their own proposal. Include a model answer on the following page so they can compare.",
      ],
      [
        "Build a useful free preview",
        "For a six-page sample, try a cover, a finished example, a short contents page, a lesson, a worked rewrite and an exercise. Put a meaningful result inside the sample. A buyer who has already improved one sentence can judge your teaching style.",
        "If you offer English and Hinglish editions, give a reader of each version the same exercise. Ask them to explain it back in their own words. Translate the intent of the instruction wherever a literal translation sounds awkward.",
      ],
      [
        "Read the exported PDF like a buyer",
        "Open the exported copy from a phone’s Downloads folder. Check whether a paragraph fits the screen, a table needs sideways scrolling, and chapter links land at the right headings. Try selecting and copying an example. A screenshot of text makes that small task frustrating.",
        "Name the file clearly, such as First-Proposal-English-v1.pdf. Send a fresh copy to one tester and ask which page they reread. That is a good place to simplify the next edition.",
      ],
    ],
    exercise:
      "Draft the last page and one complete lesson today. Ask a reader to finish the exercise using only those two pages.",
    related: ["instagram-content-for-ebook-sales", "digital-product-sales-page"],
  },
  "sell-editable-templates": {
    intro:
      "The first question after someone opens a template is often “Can I type here?” A good template answers that question before the buyer has to send you a message.",
    sections: [
      [
        "Choose one repeatable task",
        "Consider a monthly planner for a freelance designer. A good first version helps them see which invoices are still unpaid. A project calendar, client directory and goal tracker can wait until you know buyers want them.",
        "Write down the minimum inputs. For this planner, a client label, due date, invoice value and amount received are enough. Put the balance beside them. Choose one consistent visual style for cells the buyer edits and label them in words as well as colour.",
      ],
      [
        "Separate the master from the example",
        "Keep your original private. Make a clean buyer copy and a second copy filled with fictional work. In the example, include a ₹5,000 invoice with ₹2,000 received. The remaining ₹3,000 gives a buyer a quick way to verify the sheet.",
        "Remove personal details, comments, hidden tabs, old links and unrelated images. Check that you have permission to distribute every asset in the package. List any fonts, paid elements or apps the buyer will need before the purchase.",
      ],
      [
        "Write a one-minute setup guide",
        "“Open the blank planner. Save your own copy. Enter one invoice in row two. Check that the balance updates. If a formula changes by mistake, start again from the clean copy.”",
        "Use a small screenshot with one arrow where the first entry goes. Include the exact filenames in the instructions. Keep the clean file, worked example and Start Here PDF together under one clearly named folder.",
      ],
      [
        "Test from outside your account",
        "Open the buyer link in a browser profile that does not own the original. Check that a customer can make an independent copy without editing anyone else’s work. For a downloadable workbook, open the exported file in each app you advertise and try a partial payment, a full payment and a blank row.",
        "Ask a tester to duplicate the next month. If they copy over a formula or carry forward an old total, adjust the template before adding more features.",
      ],
    ],
    exercise:
      "Hand someone the clean file and setup guide. Give them a single invoice to enter and see if they can find the balance without your help.",
    related: ["youtube-product-demo", "digital-download-delivery"],
  },
  "price-a-digital-download": {
    intro:
      "A ₹199 file that takes five minutes to support and a ₹299 file that takes half an hour to explain are different offers. A useful pricing test accounts for both the money and the work involved.",
    sections: [
      [
        "List what the buyer receives",
        "Start with the smallest version that solves the problem. A printable lesson planner might contain a blank week, a completed example and a one-page instruction sheet. A second version could add an editable spreadsheet and a monthly overview.",
        "Write both versions in a short comparison. If you cannot explain when the more expensive one helps, test a single offer first. Page count alone says little about how much time the buyer saves.",
      ],
      [
        "Calculate what one sale leaves",
        "Use an illustrative payment fee of 2% and set aside 3% of sales for possible refunds. These are example assumptions. Replace them with your actual figures. In this simplified model, both percentages apply to the original price.",
        "At ₹199, the combined 5% allowance is ₹9.95. That leaves ₹189.05 per sale before fixed costs, tax and your time. At ₹299, the same calculation leaves ₹284.05. If you pay for traffic, subtract the average acquisition cost per order too.",
      ],
      [
        "Compare a week at each price",
        "Suppose 12 people buy at ₹199. Multiplying 12 by ₹189.05 gives ₹2,268.60. Eight sales at ₹299 leave ₹2,272.40. Those two weeks are just ₹3.80 apart before fixed expenses.",
        "Now include support. Twelve five-minute conversations take an hour. Eight half-hour calls take four hours. Record actual support minutes alongside your sales totals. A clearer setup page may change the economics more than a price change.",
      ],
      [
        "Run a fair comparison",
        "Keep the audience, file contents and description as similar as possible. Record visits, completed purchases, refunds and common objections. A week with a popular video may bring in people with very different intentions, so compare results per 100 similar visits.",
        "Small samples can swing sharply. Treat the first test as a clue. If buyers mostly ask whether the planner works on mobile, test a phone demo before trying a discount.",
      ],
    ],
    exercise:
      "Run both prices through the homepage profit calculator with your own costs. Write down the order count and support time each version would need.",
    related: ["digital-product-sales-page", "whatsapp-buyer-messages"],
  },
  "instagram-content-for-ebook-sales": {
    intro:
      "Take one chapter from a guide to food photography. The lesson is simple enough to try at home. Move a plate next to a window and use a sheet of white paper to soften the shadow. That single lesson can carry a week of Instagram posts.",
    sections: [
      [
        "Day 1 and 2 · Show the difference",
        "On day one, photograph the same plate twice with the same phone and framing. Put the improved shot first. Follow it with the original and a wider view of where you stood. Ask which lighting problem people have in their own kitchen.",
        "On day two, record a short Reel showing the plate moving towards the window. Use text on screen so a viewer watching without sound can follow. End on the finished photo for long enough to see the texture.",
      ],
      [
        "Day 3 and 4 · Make the lesson usable",
        "On day three, publish a carousel someone can save. Give each slide one instruction. Turn off the ceiling light, move near the window, place white paper opposite it and compare the shadows. Show your actual setup.",
        "On day four, use a Story to ask what went wrong. Offer two specific options such as dark shadows and shiny reflections. Save the answers as ideas for your next demonstration. Ask permission before sharing a reader’s picture.",
      ],
      [
        "Day 5 and 6 · Show the product",
        "On day five, answer the most common question with a new photograph. If reflections were the problem, move the plate slightly and show the difference. Mention where that example appears in the book.",
        "On day six, open the PDF on your phone. Show the contents and one complete exercise. Point out the language, file type and equipment required. A buyer can now judge both the quality of the photos and how easy the guide is to read.",
      ],
      [
        "Day 7 · Make one clear invitation",
        "“Want the full set of kitchen lighting exercises? Open the sample in my profile. The PDF includes six setups you can try with a phone and a window.” Adapt the details to your actual product and check the link from a second device.",
        "At the end of the week, separate saves, sample requests and purchases. A post with modest reach that sends five people to the sample deserves another test. Repeat the format with the next chapter and compare.",
      ],
    ],
    exercise:
      "Pick one chapter. Photograph the starting point, the change and the result. Those three images give you the first carousel and a shot list for tomorrow.",
    related: ["youtube-product-demo", "whatsapp-buyer-messages"],
  },
  "seo-for-digital-products": {
    intro:
      "A teacher searching for a “printable weekly lesson planner A4” has already given you a brief. They want to see a week, check the paper size and decide whether the layout fits their classes. Use that brief to plan the page.",
    sections: [
      [
        "1. Find a question close to a purchase",
        "Collect the words people use when they ask about your download. Sort them by task. “How do I plan five classes?” calls for a teaching article. “A4 weekly lesson planner PDF” calls for a product page with a visible sample.",
        "Keep these two pages distinct. The article can walk through filling in a real week. The product page can list the formats and show the blank planner at a readable size.",
      ],
      [
        "2. Write a specific title and opening",
        "“Printable weekly lesson planner for teachers (A4 PDF)” tells a visitor who the file is for and how it is delivered. Use a short address such as /weekly-lesson-planner. Put the important details in the first paragraph too.",
        "Read the opening aloud. If the same phrase appears in every sentence, replace repetition with a useful detail about the number of periods, room for homework or whether there is a Monday start.",
      ],
      [
        "3. Describe the sample in text",
        "Show an image of the filled sheet beside a short explanation. For a meaningful image, describe the visible information in the alternative text. For example, “Five weekday columns with a homework row and a notes panel.” Use empty alternative text for purely decorative shapes.",
        "Include a sentence about how the buyer prints the file. A screenshot alone is hard to use on a small screen, and a written explanation is available to people using assistive technology.",
      ],
      [
        "4. Connect the guide and the offer",
        "After the worked example, link to the product with a phrase like “Preview the A4 weekly lesson planner”. On the product page, link back to the example for people who want to see the planning method before deciding.",
        "Open both links in a fresh browser tab. Each page should have a stable address and working links that visitors can copy and share.",
      ],
      [
        "5. Review what visitors actually find",
        "After publication, compare the questions that bring visitors to the page with the questions you expected. If people keep asking for a Sunday start, say which version is included. Add a second layout only if you can deliver it.",
        "Keep a dated record of the change and watch whether more readers reach the preview. Search visibility can take time and there is no guaranteed ranking.",
      ],
    ],
    exercise:
      "Write one buyer question and one learning question. Draft a different headline for each, then write the sentence that links the two pages.",
    related: ["digital-product-sales-page", "write-an-ebook"],
  },
  "youtube-product-demo": {
    intro:
      "When a buyer asks whether a budget tracker works on their phone, a short recording can answer more than a long list of features. Use this two-minute script to show a single task from start to finish.",
    sections: [
      [
        "Before recording · Prepare a clean copy",
        "Duplicate the file, use fictional numbers and turn off notifications. Check the visible account name, recent files and tabs. Increase the zoom until the labels are readable on a second phone.",
        "Write the result you want someone to remember. In this demo, a shopper with ₹2,000 left for groceries enters a ₹450 purchase and sees ₹1,550 remaining. Prepare the completed view and a fresh version ready for entry.",
      ],
      [
        "0–15 seconds · Start with the answer",
        "“Here’s how I check my grocery budget while I’m still at the shop. This is the monthly tracker on my phone, and the green box shows what I have left.”",
        "Show the completed result immediately. Give the viewer a moment to read the number. Name the app and explain whether the buyer needs to install it or make a copy.",
      ],
      [
        "15–75 seconds · Film one continuous task",
        "Switch to the fresh example. Open the expense tab, choose groceries and enter ₹450. Pause on the field before tapping Save. Return to the summary and show how the old balance changed.",
        "Explain one mistake a beginner might make. If the transaction ends up in the wrong month, show where to check the date. Avoid editing out a required setup step just to make the workflow look shorter.",
      ],
      [
        "75–120 seconds · Explain what arrives",
        "Use the next 25 seconds to show the blank sheet and instructions included in the download. Show what can be edited and whether a printable version exists. Make any requirements clear.",
        "Spend the last 20 seconds telling viewers where to find the sample. Use a descriptive video title such as “Track grocery spending on your phone with a monthly budget sheet”. Check captions carefully, especially the currency amounts.",
      ],
    ],
    exercise:
      "Watch the recording once with the sound off. If you cannot identify the starting amount, the entry and the final balance, add three short captions.",
    related: ["sell-editable-templates", "instagram-content-for-ebook-sales"],
  },
  "whatsapp-buyer-messages": {
    intro:
      "A buyer sends “Price?” while looking at two different PDFs. A helpful reply answers the question quickly and makes it easy to check the file before buying. Below are examples for a fictional ₹199 planner, with English and Hinglish versions you can adapt.",
    sections: [
      [
        "When the buyer asks about price",
        "“The weekly planner is ₹199 for a single purchase. It includes a blank PDF and a filled example. Would you like to see a sample page?”",
        "“Weekly planner ₹199 ka hai. Ek baar pay karna hai. Blank PDF aur filled example dono milenge. Sample page bhejun?”",
        "If the buyer could mean two products, name them and ask which one they saw. Check the current price and included files before using a saved reply.",
      ],
      [
        "When language or format matters",
        "“The instructions come in English and Hinglish. The planner itself is an English PDF for printing. Do you need an editable sheet instead?”",
        "“Instructions English aur Hinglish dono mein hain. Planner English mein hai aur print karne ke liye PDF hai. Aapko editable sheet chahiye kya?”",
        "An honest limitation saves both people time. If someone needs to type into a file, show them the editable version or explain that your printable will not meet that need.",
      ],
      [
        "When the buyer is ready",
        "“I can send the product page here. Please check the preview, total and delivery details before you place an order. You can pay through the checkout when it’s available.”",
        "“Product page ka link yahin bhej doon? Order se pehle preview, total aur delivery details check kar lena. Payment checkout par hi karna.”",
        "Use the actual product link and say clearly if checkout is in preview. Never ask buyers to send payment credentials or a one-time password in chat.",
      ],
      [
        "When the download is missing",
        "“Sorry the file hasn’t reached you. Could you check your spam folder and share just the order reference in a private message? I’ll use it to check the delivery status.”",
        "“File nahi mili? Ek baar spam folder check kar lijiye. Private chat mein sirf order reference bhej dijiye, main delivery status check karunga.”",
        "Respond to the current request. Ask before sending any later reminder, and stop if the person declines. Keep order details out of public groups and screenshots.",
      ],
    ],
    exercise:
      "Save a price reply and a format reply for one product. Replace every example detail with a fact you can verify on its product page.",
    related: ["digital-download-delivery", "digital-product-sales-page"],
  },
  "digital-product-sales-page": {
    intro:
      "A visitor opening a link from a friend usually has three questions. Is this for me? What will I receive? Can I use it on my device? Answer those before asking them to scroll through a long list of bonuses.",
    sections: [
      [
        "Lead with a specific job",
        "Imagine you sell a revision timetable for college students. “The ultimate student productivity system” could describe almost anything. “Plan your last 14 days of revision on one printable sheet” tells a student what they can do tonight.",
        "Follow it with the essential details. A4 PDF, two layout options, one filled example, English instructions. Put the actual price beside the next step. A phone user should be able to find the file type and price without zooming.",
      ],
      [
        "Show the file in use",
        "Make the first image a completed timetable. Use realistic sample entries, including one rest day and one missed session that has been moved. A buyer can see how much room each day has and whether the system survives a change of plan.",
        "Below the picture, offer a usable sample. Label the link “Preview the blank timetable” if that is exactly where it goes. Try the link in a private browser window before sharing it.",
      ],
      [
        "Explain what is included and what is separate",
        "Give each file one line. If the buyer needs a printer, mention it. If a spreadsheet version costs extra, place it in a separate, clearly priced choice. Show the new total as soon as someone selects it.",
        "“This pack contains a blank timetable and a completed example. Both are printable PDFs. The editable spreadsheet is sold separately.”",
        "State the permitted uses in plain words. A teacher planning to share a file with a whole class may need different permission from a student printing one copy.",
      ],
      [
        "Remove uncertainty at checkout",
        "Explain how the file arrives, what happens if delivery fails and how the buyer can ask for help. Put links to the delivery and refund policies within easy reach. If the button opens a preview, label the action accordingly.",
        "Ask someone to scan the page for ten seconds, then close it. Can they tell you what they get, what they pay and what happens next? Use the first missing answer to decide what to edit.",
      ],
    ],
    exercise:
      "Write a headline, one sentence listing the files and one sample link label. Give those three lines to a reader before designing the rest of the page.",
    related: ["price-a-digital-download", "seo-for-digital-products"],
  },
  "digital-download-delivery": {
    intro:
      "A buyer taps a link on a phone just before a class starts. The email opens, but the file has a confusing name and the link asks for a login they do not have. A short delivery rehearsal can catch both problems before launch.",
    sections: [
      [
        "Prepare exactly what was advertised",
        "Make a list of the files attached to each product. For a bilingual guide, record the English PDF, the Hinglish PDF and any companion workbook separately. Open every file and compare the title, language and first exercise with the product preview.",
        "Use names that make sense in a Downloads folder. Week-Planner-English.pdf and Week-Planner-Hinglish.pdf are easier to recognise than final-2.pdf. When several files arrive in a ZIP, include brief instructions for extracting it on a phone.",
      ],
      [
        "Rehearse each order state",
        "In a test environment, walk through a pending order, a failed payment and a verified paid order. The pending screen should explain that confirmation is still needed. A failure should tell the buyer how to check the order before trying again.",
        "Release paid files only after the order has been verified. Test the main item by itself and then with each add-on. Confirm that the buyer sees exactly the products in the order and receives only one delivery message for the same purchase.",
      ],
      [
        "Make the delivery email easy to scan",
        "“Your weekly planner is ready. Open your order to download the blank PDF and the worked example. If the link has expired, request a new link from the order page.”",
        "Use wording that matches the access options you actually support. Include the product name, a reference and one clear link. State any link expiry separately from how long the buyer is entitled to use the product.",
      ],
      [
        "Plan for a missing or expired link",
        "Ask the buyer to check spam, promotions and the address entered at checkout. Use a private support channel to verify the order and ownership before replacing access. Keep payment details and download links out of public comments.",
        "Have a tester open the email using mobile data in a signed-out browser. Ask them to find the file again ten minutes later. If they get lost, improve the instructions before adding another email.",
      ],
    ],
    exercise:
      "Create a test checklist with four rows for pending payment, confirmed purchase, missing email and expired link. For each row, record what the buyer sees and what support should do next.",
    related: ["whatsapp-buyer-messages", "sell-editable-templates"],
  },
};
