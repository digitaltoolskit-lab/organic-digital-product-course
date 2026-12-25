import { offerPrice } from "../Checkout";

export const num = (value: number) => String(value).padStart(2, "0");
export const price = `₹${offerPrice}`;

export const previewImage = (
  folder: string,
  language: "en" | "hi",
  page: number,
  width: 160 | 540 | 1440,
) => `${import.meta.env.BASE_URL}${folder}/${language}-${page}-${width}.webp`;
