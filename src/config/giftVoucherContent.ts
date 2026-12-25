import type { FormFieldDefinition } from '../types/formTypes';

// Copy and choices taken from the original page (https://www.time-for-you.be/cadeaubon).
export const GIFT_VOUCHER_CONTENT = {
  pageHeading: 'Cadeaubon',
  choiceLabel: 'Kies het bedrag ofwel een sessie',
  choiceNote: 'Staat uw gewenste bedrag er niet bij?',
  // Linked to the contact page
  choiceNoteLinkLabel: 'Contacteer mij dan.',
  // Joins the amount and the session(s) it stands for, e.g. "€ 60 - of Knuffelsessie"
  sessionSeparator: ' - of ',
  senderHeading: 'Zender',
  recipientHeading: 'Ontvanger',
  submitLabel: 'Voeg toe aan winkelwagen',
};

export interface GiftVoucherOption {
  amountInCents: number;
  // Sessions this amount pays for exactly, shown next to the amount
  sessions: string[];
}

export const GIFT_VOUCHER_OPTIONS: GiftVoucherOption[] = [
  { amountInCents: 500, sessions: [] },
  { amountInCents: 1000, sessions: [] },
  { amountInCents: 2000, sessions: [] },
  { amountInCents: 3000, sessions: [] },
  { amountInCents: 4000, sessions: [] },
  { amountInCents: 5000, sessions: [] },
  { amountInCents: 6000, sessions: ['Knuffelsessie'] },
  { amountInCents: 7000, sessions: [] },
  { amountInCents: 8000, sessions: [] },
  { amountInCents: 9000, sessions: ['Ontspanningsmassage'] },
  { amountInCents: 12500, sessions: ['Lomi Lomi', 'Belly Lomi', 'Ademsessie'] },
  { amountInCents: 18000, sessions: ['De-Armouring', 'Tantra massage'] },
];

// Voucher pictures live in `src/assets/images/cadeaubon/`, one per amount in whole euros
// (e.g. `cadeaubon-125.jpg`); an option renders without a picture while its file is missing.
export const GIFT_VOUCHER_IMAGE = {
  folder: 'cadeaubon',
  fileNamePrefix: 'cadeaubon-',
  fileExtension: '.jpg',
  width: 480,
};

export const GIFT_VOUCHER_MESSAGE_FIELD: FormFieldDefinition = {
  name: 'message',
  label: 'Bericht aan ontvanger',
  type: 'textarea',
};

export const GIFT_VOUCHER_SENDER_FIELDS: FormFieldDefinition[] = [
  { name: 'senderName', label: 'Uw naam', type: 'text', required: true, autocomplete: 'name' },
];

export const GIFT_VOUCHER_RECIPIENT_FIELDS: FormFieldDefinition[] = [
  { name: 'recipientName', label: 'Naam van de ontvanger', type: 'text', required: true },
  { name: 'recipientEmail', label: 'Email van ontvanger', type: 'email', required: true },
];
