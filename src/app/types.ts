import { books } from "../reference-data";

export type Book = (typeof books)[number];
