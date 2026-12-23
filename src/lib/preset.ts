import type { Preset } from '@profitstudio/booking-engine';

/**
 * Lark & Lens's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one exam or fitting for ONE person with the one optometrist, on one calendar. Two
 * children are two bookings. The buffer is the time to write up the visit and wipe down the instruments.
 *
 * The order matters: the page sets the services like an eye chart, the first one largest and each one after it
 * a size smaller. Prices never include glasses, contact lenses or drops; the page says so in words.
 */
export const sitePreset = {
  id: 'optometrist',
  label: 'Optometry & Eyewear',
  terminology: { customer: 'patient', customers: 'patients', booking: 'visit', bookings: 'visits' },
  previewBusiness: {
    name: 'Sample Optometry',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(503) 555-0128', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 120,
    maxAdvanceDays: 90,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Closed on Sundays and Mondays. Late on Thursdays, for people with jobs.
  workingHours: [
    { weekday: 2, start: '09:00', end: '17:30' },
    { weekday: 3, start: '09:00', end: '17:30' },
    { weekday: 4, start: '11:00', end: '19:30' },
    { weekday: 5, start: '09:00', end: '17:30' },
    { weekday: 6, start: '10:00', end: '16:00' },
  ],
  services: [
    {
      name: 'Comprehensive Eye Exam',
      description: 'How well you see, why, and whether your eyes look healthy. You leave with a written prescription. Good for: anyone whose glasses have started to lie',
      durationMinutes: 40,
      bufferAfterMinutes: 10,
      priceCents: 14500,
      priceFrom: false,
    },
    {
      name: 'Contact Lens Exam & Fitting',
      description: 'The full exam, then we measure, fit and watch how the lenses sit. First-timers learn to put them in and take them out. Good for: new and current wearers',
      durationMinutes: 50,
      bufferAfterMinutes: 10,
      priceCents: 18500,
      priceFrom: false,
    },
    {
      name: 'Dry Eye Consultation',
      description: 'Gritty, tired or watery eyes. We look for the reason first and talk about what to do second. Good for: screens, contacts and winter heating',
      durationMinutes: 40,
      bufferAfterMinutes: 10,
      priceCents: 13000,
      priceFrom: false,
    },
    {
      name: 'Kids’ Eye Exam',
      description: 'The same care with pictures instead of letters, so nobody has to know the alphabet. A parent stays in the room. Good for: school age and younger',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 11000,
      priceFrom: false,
    },
    {
      name: 'Frame Styling Session',
      description: 'Half an hour at the wall with someone who will tell you the truth about your eyebrows. Bring any prescription. Good for: choosing without a crowd',
      durationMinutes: 30,
      bufferAfterMinutes: 0,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Glasses Adjustment',
      description: 'Crooked, slipping or sat on. We heat, bend and tighten, wherever you bought them. Good for: the pair you are wearing now',
      durationMinutes: 15,
      bufferAfterMinutes: 0,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;
