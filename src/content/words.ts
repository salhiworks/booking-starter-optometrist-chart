/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the shop',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the optometrist',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the shop',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the shop’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'visit',
  bookings: 'visits',
  aBooking: 'a visit',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Visit', title: 'Choose a visit' },
    time: { label: 'Date & time', title: 'Choose a day and a time' },
    details: { label: 'Your details', title: 'Your details' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the shop. Glasses, contact lenses and drops are extra.',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. You hear the full one before anything begins.',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only used if we need to reach you about this visit.',
  notesLabel: 'Anything we should know',
  notesHint: 'A frame you saw in the window, a second pair to fix. Leave health and card details out: we ask about your eyes in person.',

  /** Buttons. */
  confirmButton: 'Book this visit',
  requestButton: 'Send my request',
  againButton: 'Book another visit',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the optometrist looks at your request',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the optometrist',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'This is a request until the shop confirms the time.';
  if (/kid|child/i.test(serviceName)) return 'Bring your child, and any glasses they already have. A favourite toy makes a good thing to look at.';
  if (/contact/i.test(serviceName)) return 'Bring the box your lenses came in, and your glasses for the way home.';
  if (/adjust|repair|styling|frame/i.test(serviceName)) return 'Bring the glasses you wear now.';
  if (/exam|consult/i.test(serviceName)) return 'Bring the glasses you wear now. If we need drops to widen your pupils, you can’t drive straight afterwards, so plan another way home.';
  return '';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'card',
  picker: 'ledger',
};
