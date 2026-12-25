import type { FormDefinition } from '../types/formTypes';

// Copy and form fields taken from the original page (https://www.time-for-you.be/contacteer-mij).
export const CONTACT_CONTENT = {
  pageHeading: 'Contacteer mij',
  detailsHeading: 'Contactgegevens',
  emailLabel: 'Mail:',
  addressLabel: 'Adres:',
  phoneLabel: 'GSM/Whatsapp:',
};

const PHONE_PLACEHOLDER = '+32 (0) 123 45 67';

export const BOOKING_FORM: FormDefinition = {
  id: 'booking',
  heading: 'Vraag of boeking',
  intro: 'In dit gedeelte kan je vragen stellen over of een boeking plannen.',
  fields: [
    { name: 'name', label: 'Naam', type: 'text', placeholder: 'Naam + Voornaam', required: true, autocomplete: 'name' },
    { name: 'phone', label: 'GSM/Telefoon', type: 'tel', placeholder: PHONE_PLACEHOLDER, required: true, autocomplete: 'tel' },
    { name: 'email', label: 'E-mail adres', type: 'email', placeholder: 'Email adres', required: true, autocomplete: 'email' },
    {
      name: 'massageType',
      label: 'Massagesoort',
      type: 'select',
      required: true,
      options: [
        'Zonder keuze',
        'Ontspanningsmassage',
        'Lomi Lomi',
        'Belly Lomi',
        'De-armouring',
        'Tantrische Massage',
        'Kashmiri Tantra',
        'Knuffelsessie',
      ],
    },
    {
      name: 'possibleMoments',
      label: 'Mogelijke momenten:',
      type: 'checkbox-group',
      options: [
        'Zaterdag 13h',
        'Zondag 13h',
        'Weekdag 18h30 (niet op vrijdag)',
        'Zaterdag 17h of 18h',
        'Zondag 17h of 18h',
      ],
    },
    { name: 'question', label: 'Uw vraag:', type: 'textarea', placeholder: 'Ik hoor graag je vraag.' },
  ],
  notes: ['Wij antwoorden zo snel mogelijk via whatsapp indien mogelijk.'],
  submitLabel: 'Indienen',
};

export const FEEDBACK_FORM: FormDefinition = {
  id: 'feedback',
  heading: 'Feedback',
  intro: 'In dit gedeelte kan je je feedback of je opmerkingen geven.',
  fields: [
    { name: 'feedbackType', label: 'Feedback Type', type: 'radio-group', required: true, options: ['Suggestie', 'Opmerking'] },
    { name: 'name', label: 'Naam:', type: 'text', placeholder: 'Naam + voornaam', required: true, autocomplete: 'name' },
    { name: 'phone', label: 'GSM/Telefoon', type: 'tel', placeholder: PHONE_PLACEHOLDER, required: true, autocomplete: 'tel' },
    { name: 'email', label: 'Email:', type: 'email', placeholder: 'E-mail', required: true, autocomplete: 'email' },
    { name: 'feedback', label: 'Feedback', type: 'textarea', required: true },
  ],
  notes: ['We horen graag je feedback', 'Dankjewel voor je inbreng.'],
  submitLabel: 'Verzend',
};

// Anchor of the feedback form, linked from the reviews page
export const FEEDBACK_FORM_ANCHOR = `#${FEEDBACK_FORM.id}`;
