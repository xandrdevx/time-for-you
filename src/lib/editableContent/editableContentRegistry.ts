import { BOOKING_FORM, CONTACT_CONTENT, FEEDBACK_FORM } from '../../config/contactContent';
import { FAQ_CONTENT, FAQ_ITEMS } from '../../config/faqContent';
import {
  GIFT_VOUCHER_CONTENT,
  GIFT_VOUCHER_MESSAGE_FIELD,
  GIFT_VOUCHER_OPTIONS,
  GIFT_VOUCHER_RECIPIENT_FIELDS,
  GIFT_VOUCHER_SENDER_FIELDS,
} from '../../config/giftVoucherContent';
import { HOME_CLOSING_LINES, HOME_WELCOME } from '../../config/homeContent';
import { REVIEWS_CONTENT } from '../../config/reviewsContent';
import { SHOP_CONTENT } from '../../config/shopContent';
import {
  CONTACT_DETAILS,
  CONTACT_PAGE,
  NAVIGATION_ITEMS,
  NEWSLETTER_TEXT,
  OPENING_HOURS_LINES,
  SOCIAL_LINKS,
} from '../../config/siteConfig';
import { TREATMENT_DETAIL_CONTENT } from '../../config/treatmentDetailContent';
import { TREATMENTS, TREATMENTS_CONTENT } from '../../config/treatmentsContent';
import { WHO_AM_I_CONTENT } from '../../config/whoAmIContent';
import { formatLongDate } from '../dateFormatting';
import { REVIEWS } from '../reviews';
import { SHOP_CATEGORIES, SHOP_PRODUCTS } from '../shopCatalog';
import { TREATMENT_PAGES } from '../treatmentPages';
import { buildFieldPath, findContentFields, type ContentField } from './contentFields';

// The registry lists every piece of site content the owner can edit in the backoffice. The content itself
// stays where it is (`src/config`, `src/data`): those values are the defaults, and the backoffice stores
// only what differs from them. Adding content here makes it editable; nothing else has to change.

/** One content object (e.g. the welcome text) inside a backoffice section. */
interface ContentSource {
  key: string;
  label: string;
  content: object;
  // Keys of this content that are not editable, on top of the technical keys that never are
  excludedKeys?: string[];
}

interface SectionDefinition {
  slug: string;
  label: string;
  group: string;
  sources: ContentSource[];
}

export interface EditableField extends ContentField {
  // Unique key of this value in the `content_overrides` table
  contentKey: string;
  sourceLabel: string;
}

export interface EditableSection {
  slug: string;
  label: string;
  group: string;
  fields: EditableField[];
}

const CONTENT_KEY_SEPARATOR = '/';

const GROUP_LABELS = {
  general: 'Algemeen',
  pages: "Pagina's",
  treatments: 'Behandelingen',
  shop: 'Webshopje',
};

// A form field's `name` is the submitted field name, not a text
const FORM_EXCLUDED_KEYS = ['name'];
// Shop prices and stock are edited on their own backoffice page (table `shop_products`)
const PRODUCT_EXCLUDED_KEYS = ['priceInCents', 'stockCount'];

const SECTION_DEFINITIONS: SectionDefinition[] = [
  {
    slug: 'algemeen',
    label: 'Contactgegevens, openingsuren en menu',
    group: GROUP_LABELS.general,
    sources: [
      { key: 'contactDetails', label: 'Contactgegevens', content: CONTACT_DETAILS },
      { key: 'openingHours', label: 'Openingsuren', content: OPENING_HOURS_LINES },
      { key: 'navigation', label: 'Menu', content: NAVIGATION_ITEMS },
      { key: 'contactButton', label: 'Menu: contactknop', content: CONTACT_PAGE },
      { key: 'socialLinks', label: 'Sociale media', content: SOCIAL_LINKS },
      { key: 'newsletter', label: 'Nieuwsbrief', content: NEWSLETTER_TEXT },
    ],
  },
  {
    slug: 'home',
    label: 'Home',
    group: GROUP_LABELS.pages,
    sources: [
      { key: 'welcome', label: 'Welkomsttekst', content: HOME_WELCOME },
      { key: 'closingLines', label: 'Slotzin', content: HOME_CLOSING_LINES },
    ],
  },
  {
    slug: 'wie-ben-ik',
    label: 'Wie ben ik?',
    group: GROUP_LABELS.pages,
    sources: [{ key: 'content', label: 'Tekst', content: WHO_AM_I_CONTENT }],
  },
  {
    slug: 'faq',
    label: 'FAQ',
    group: GROUP_LABELS.pages,
    sources: [
      { key: 'content', label: 'Pagina', content: FAQ_CONTENT },
      ...FAQ_ITEMS.map((faqItem, index) => ({
        key: `item-${index}`,
        label: `Vraag ${index + 1}`,
        content: faqItem,
      })),
    ],
  },
  {
    slug: 'contact',
    label: 'Contacteer mij',
    group: GROUP_LABELS.pages,
    sources: [
      { key: 'content', label: 'Pagina', content: CONTACT_CONTENT },
      { key: 'bookingForm', label: 'Formulier: vraag of boeking', content: BOOKING_FORM, excludedKeys: FORM_EXCLUDED_KEYS },
      { key: 'feedbackForm', label: 'Formulier: feedback', content: FEEDBACK_FORM, excludedKeys: FORM_EXCLUDED_KEYS },
    ],
  },
  {
    slug: 'cadeaubon',
    label: 'Cadeaubon',
    group: GROUP_LABELS.pages,
    sources: [
      { key: 'content', label: 'Pagina', content: GIFT_VOUCHER_CONTENT },
      // The amounts decide which voucher picture is shown, so only the session names are editable
      { key: 'options', label: 'Bedragen: sessies', content: GIFT_VOUCHER_OPTIONS, excludedKeys: ['amountInCents'] },
      { key: 'messageField', label: 'Formulier', content: GIFT_VOUCHER_MESSAGE_FIELD, excludedKeys: FORM_EXCLUDED_KEYS },
      { key: 'senderFields', label: 'Formulier: zender', content: GIFT_VOUCHER_SENDER_FIELDS, excludedKeys: FORM_EXCLUDED_KEYS },
      { key: 'recipientFields', label: 'Formulier: ontvanger', content: GIFT_VOUCHER_RECIPIENT_FIELDS, excludedKeys: FORM_EXCLUDED_KEYS },
    ],
  },
  {
    slug: 'recensies',
    label: 'Recensies',
    group: GROUP_LABELS.pages,
    sources: [
      { key: 'content', label: 'Pagina', content: REVIEWS_CONTENT },
      ...REVIEWS.map((review) => ({
        // Author and date identify a review, whatever the order of the list
        key: `review-${review.date}-${review.author}`,
        label: `${review.author} (${formatLongDate(review.date)})`,
        content: review,
      })),
    ],
  },
  {
    slug: 'behandelingen',
    label: 'Overzicht en prijzen',
    group: GROUP_LABELS.treatments,
    sources: [
      { key: 'content', label: 'Pagina', content: TREATMENTS_CONTENT },
      ...TREATMENTS.map((treatment) => ({
        // The photo file name identifies a treatment, also after its title is changed
        key: `treatment-${treatment.imageFileName}`,
        label: treatment.title,
        content: treatment,
      })),
      { key: 'detailLabels', label: 'Knoppen op de behandelpagina’s', content: TREATMENT_DETAIL_CONTENT },
    ],
  },
  ...TREATMENT_PAGES.map((treatmentPage) => ({
    slug: `behandeling-${treatmentPage.slug}`,
    label: treatmentPage.title,
    group: GROUP_LABELS.treatments,
    sources: [{ key: 'page', label: treatmentPage.title, content: treatmentPage }],
  })),
  {
    slug: 'webshop',
    label: 'Overzicht en categorieën',
    group: GROUP_LABELS.shop,
    sources: [
      { key: 'content', label: 'Pagina', content: SHOP_CONTENT },
      ...SHOP_CATEGORIES.map((category) => ({
        key: `category-${category.slug}`,
        label: `Categorie ${category.name}`,
        content: category,
        // Products have a section of their own
        excludedKeys: ['products'],
      })),
    ],
  },
  ...SHOP_PRODUCTS.map(({ product }) => ({
    slug: `product-${product.slug}`,
    label: product.name,
    group: GROUP_LABELS.shop,
    sources: [{ key: 'product', label: product.name, content: product, excludedKeys: PRODUCT_EXCLUDED_KEYS }],
  })),
];

function buildSection(definition: SectionDefinition): EditableSection {
  const fields = definition.sources.flatMap((source) =>
    findContentFields(source.content, new Set(source.excludedKeys)).map((field) => ({
      ...field,
      contentKey: [definition.slug, source.key, buildFieldPath(field.pathSegments)].join(CONTENT_KEY_SEPARATOR),
      sourceLabel: source.label,
    })),
  );
  return { slug: definition.slug, label: definition.label, group: definition.group, fields };
}

// Built once, when this module loads: at that moment the content still holds its default values,
// which is what `defaultValue` of every field records.
export const EDITABLE_SECTIONS: EditableSection[] = SECTION_DEFINITIONS.map(buildSection);

export const EDITABLE_FIELDS: EditableField[] = EDITABLE_SECTIONS.flatMap((section) => section.fields);

export function findEditableSection(sectionSlug: string | undefined): EditableSection | undefined {
  return EDITABLE_SECTIONS.find((section) => section.slug === sectionSlug);
}

/** Sections grouped under their group label, in registry order. */
export function groupEditableSections(): { groupLabel: string; sections: EditableSection[] }[] {
  return Object.values(GROUP_LABELS).map((groupLabel) => ({
    groupLabel,
    sections: EDITABLE_SECTIONS.filter((section) => section.group === groupLabel),
  }));
}
