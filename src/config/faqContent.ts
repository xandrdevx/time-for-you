import type { ContentBlock } from '../types/contentTypes';

// Questions and answers copied verbatim from the original page (https://www.time-for-you.be/faq).
export const FAQ_CONTENT = {
  pageHeading: 'FAQ',
  intro:
    'Als je vragen hebt staat deze misschien hier al tussen. Heb je vragen over deze vragen of andere, neem aub contact op.',
};

export interface FaqItem {
  question: string;
  answerBlocks: ContentBlock[];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is massage voor iedereen?',
    answerBlocks: [
      { type: 'paragraph', html: 'Ja natuurlijk Iedereen is welkom. Er wordt geen oordeel over jou geveld.' },
      { type: 'paragraph', html: 'Je bent wie je bent en je bent mooi zoals je bent.' },
    ],
  },
  {
    question: 'Kan de masseur een massage weigeren?',
    answerBlocks: [
      { type: 'paragraph', html: 'Ja dat kan. Er zijn enkele contra indicaties.' },
      {
        type: 'list',
        ordered: false,
        items: [
          'geen massage in de eerste 3 maand van de zwangerschap (foetus kan loslaten)',
          'extreme vermoeidheid (onvoldoende verwerking van massageprikkels)',
          'koorts (massage kan de verhoogde stofwisseling verergeren)',
          'kanker (in overleg met je arts toch mogelijk)',
          'cardiovasculaire aandoening: hartprobleem, hoge bloeddruk (door ontspanning kan hartritme dalen, overleg met je arts)',
          'infectieziekten: griep, verkoudheid ... (massage kan de symtomen verergeren)',
          'steenpuisten en besmettelijke huidaandoeningen (besmettingsgevaar en uitbreidingsgevaar)',
        ],
      },
    ],
  },
  {
    question: 'Moet ik zelf iets meebrengen?',
    answerBlocks: [
      {
        type: 'paragraph',
        html: 'Nee. Warme olie en handdoeken zijn voorzien. Je hoeft niets zelf mee te brengen. Heb je echter een olie van jezelf die je graag wil dat gebruikt wordt dan mag je die gerust meebrengen.',
      },
    ],
  },
  {
    question: 'Hoe kan ik betalen?',
    answerBlocks: [
      {
        type: 'paragraph',
        html: 'Je kan contant betalen. Graag gepast aub. Of je kan via de bankapp betalen.',
      },
    ],
  },
  {
    question: 'Is er douchemogelijkheid?',
    answerBlocks: [
      {
        type: 'paragraph',
        html: 'als je het niet fijn vindt dat er olie op je huid zit na de massage is er de mogelijkheid om te douchen. Hiervoor vraag ik je vriendelijk om eigen producten mee te brengen. Handdoeken zijn er voldoende. Wel graag op voorhand laten weten aub.',
      },
    ],
  },
];
