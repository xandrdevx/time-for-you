// Long-form page content (imported from the original site into `src/data/*.json`) is stored as a flat list
// of blocks, rendered by the ContentBlocks component. The `html` strings only contain <strong>, <em>, <br>,
// <a>, <ul> and <li>.

export interface HeadingBlock {
  type: 'heading';
  level: 2 | 3;
  text: string;
}

export interface ParagraphBlock {
  type: 'paragraph';
  html: string;
}

export interface ListBlock {
  type: 'list';
  ordered: boolean;
  items: string[];
}

export interface ImageBlock {
  type: 'image';
  // Path relative to `src/assets/images/`; nothing is rendered while the file is missing
  imagePath: string;
  altText: string;
}

export interface TableBlock {
  type: 'table';
  headerRow: string[];
  rows: string[][];
}

export type ContentBlock = HeadingBlock | ParagraphBlock | ListBlock | ImageBlock | TableBlock;

export interface TreatmentPage {
  slug: string;
  title: string;
  blocks: ContentBlock[];
  extraInfo: {
    title: string;
    blocks: ContentBlock[];
  };
}

export interface Review {
  author: string;
  // ISO date (yyyy-mm-dd)
  date: string;
  rating: number;
  paragraphs: string[];
}

export interface ShopProduct {
  slug: string;
  name: string;
  priceInCents: number;
  // Null when the original shop shows no stock count for the product
  stockCount: number | null;
  imagePath: string;
  descriptionSections: { blocks: ContentBlock[] }[];
}

export interface ShopCategory {
  slug: string;
  name: string;
  imagePath: string | null;
  introBlocks: ContentBlock[];
  products: ShopProduct[];
}
