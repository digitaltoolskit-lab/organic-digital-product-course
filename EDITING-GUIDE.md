# Website editing guide

## Main page sections

The page order is controlled in `src/app/App.tsx`.

- Hero section: `src/app/components/HeroSection.tsx`
- Learning section: `src/app/components/LearningSection.tsx`
- Ebook bundle: `src/app/components/BundleSection.tsx`
- Bonuses: `src/app/components/BonusesSection.tsx`
- Audience section: `src/app/components/ForWhoSection.tsx`
- Receipt preview: `src/app/components/ReceiptSection.tsx`
- FAQ: `src/app/components/FAQSection.tsx`
- Footer: `src/app/components/FooterSection.tsx`

## Hero section files

- Main hero layout: `src/app/components/HeroSection.tsx`
- Heading and introduction: `src/app/components/hero/HeroCopy.tsx`
- Video and sound prompt: `src/app/components/hero/SalesVideo.tsx`
- Hero statistics: `src/app/components/hero/HeroStats.tsx`
- Moving ebook cover row: `src/app/components/hero/CoverRows.tsx`

## Bundle section files

- Section container: `src/app/components/BundleSection.tsx`
- Section heading: `src/app/components/bundle/BundleHeader.tsx`
- Ebook cards: `src/app/components/bundle/BundleGrid.tsx`
- Individual ebook card: `src/app/components/BookPanel.tsx`

## Text and product data

Edit these values in `src/reference-data.ts`:

- Ebook titles and topics: `books`
- Learning cards: `learn`
- Audience cards: `audience`
- FAQ questions and answers: `faq`
- Bonus names: `bonuses`

Edit the offer price in `src/Checkout.tsx` by changing `offerPrice`.

## Media

- Sales video: `public/ProToolsKit_Sales_Video_v2.mp4`
- Video cover poster: `public/ProToolsKit_Video_Cover.png`
- Ebook cover images: top-level `HD-*.png`
