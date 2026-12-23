import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const SERVICE = 'The name of one of your services, as it is written on the Services page. Nothing is shown if no service has that name.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header and on the shopfront in the last photograph.', default: 'Lark & Lens', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'Buttons and small highlights. Text on it is chosen for you. The red and green bars of the chart keep their own colours.', default: '#00834f' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The eye chart and the trial lens.',
      fields: [
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: 'Set as an eye chart: the first word is the big letter, then each line gets longer and smaller. A short first word and six to ten words in all look best.',
          default: 'See the whole street sign, not a green blur',
          maxLength: 80,
          required: true,
        },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', help: 'One short sentence: who you are and where.', default: 'An optometrist and a wall of good frames on NW 23rd Avenue.', maxLength: 120, rows: 2 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book an exam', maxLength: 24, required: true },
        { type: 'longText', id: 'hero.small', label: 'Bottom line', help: 'The smallest line of the chart.', default: 'This is not an eye test. We have a better one.', maxLength: 140, rows: 2 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Street',
          help: 'Blurred behind the chart, sharp inside the lens. Put the thing worth reading in the upper right: that is where the lens rests.',
          default: { src: '/photos/street-1200.webp', alt: 'A wet, leafy street of small wooden shops, with a green street sign that says NW 23rd Avenue', width: 1200, height: 675 },
          aspectRatio: 1.78,
        },
      ],
    },
    {
      id: 'frames',
      label: 'Frames',
      description: 'The full-width photograph of your frames.',
      fields: [
        { type: 'text', id: 'frames.title', label: 'Heading', default: 'Our other eye chart', maxLength: 40, required: true },
        { type: 'longText', id: 'frames.text', label: 'Text', default: 'Read it from the top. The wall changes as frames sell, so come and see what is on it this week.', maxLength: 180, rows: 3 },
        { type: 'text', id: 'frames.service', label: 'Service to book here', help: SERVICE, default: 'Frame Styling Session', maxLength: 80 },
        {
          type: 'image',
          id: 'frames.photo',
          label: 'Picture',
          help: 'Keep both upper corners empty: the heading is printed on one of them.',
          default: { src: '/photos/frames-1200.webp', alt: 'Eighteen pairs of glasses on five steel rails, one pair at the top and seven at the bottom, like an eye chart', width: 1200, height: 675 },
          aspectRatio: 1.78,
        },
      ],
    },
    {
      id: 'services',
      label: 'Exams and prices',
      description: 'The heading around your services. The services themselves are on the Services page of the dashboard; the first one is printed largest.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', default: 'Exams, fittings and first aid for glasses', maxLength: 70, required: true },
        { type: 'longText', id: 'services.note', label: 'About the prices', default: 'These are prices for the visit. Glasses, contact lenses and drops cost extra, and you hear how much before you decide.', maxLength: 240, rows: 3 },
      ],
    },
    {
      id: 'choose',
      label: 'One or two?',
      description: 'Up to three questions, each with two answers, that lead to a service. Answers are only used to choose the service. They are not saved or sent.',
      fields: [
        { type: 'text', id: 'choose.title', label: 'Heading', default: 'Better with one, or two?', maxLength: 50, required: true },
        { type: 'longText', id: 'choose.intro', label: 'Text', default: 'Three questions at most, and you can’t get them wrong. The machine is called a phoropter. You will meet it on the day.', maxLength: 200, rows: 3 },
        { type: 'text', id: 'choose.q1', label: 'First question', default: 'What is bothering you?', maxLength: 50, required: true },
        { type: 'text', id: 'choose.q1a', label: 'Answer one', help: 'Leads to “Who is it for?”', default: 'How I see', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q1b', label: 'Answer two', help: 'Leads to “What is wrong with them?”', default: 'My glasses', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q2', label: 'After “one”', default: 'Who is it for?', maxLength: 50, required: true },
        { type: 'text', id: 'choose.q2a', label: 'Answer one', help: 'Leads to one more question.', default: 'An adult', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q2b', label: 'Answer two', default: 'A child', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q2bService', label: 'Answer two books', help: SERVICE, default: 'Kids’ Eye Exam', maxLength: 80 },
        { type: 'text', id: 'choose.q3', label: 'After “one” again', default: 'What do you want to wear?', maxLength: 50, required: true },
        { type: 'text', id: 'choose.q3a', label: 'Answer one', default: 'Glasses', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q3aService', label: 'Answer one books', help: SERVICE, default: 'Comprehensive Eye Exam', maxLength: 80 },
        { type: 'text', id: 'choose.q3b', label: 'Answer two', default: 'Contact lenses', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q3bService', label: 'Answer two books', help: SERVICE, default: 'Contact Lens Exam & Fitting', maxLength: 80 },
        { type: 'text', id: 'choose.q4', label: 'After “two”', default: 'What is wrong with them?', maxLength: 50, required: true },
        { type: 'text', id: 'choose.q4a', label: 'Answer one', default: 'They sit crooked', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q4aService', label: 'Answer one books', help: SERVICE, default: 'Glasses Adjustment', maxLength: 80 },
        { type: 'text', id: 'choose.q4b', label: 'Answer two', default: 'I’m bored of them', maxLength: 32, required: true },
        { type: 'text', id: 'choose.q4bService', label: 'Answer two books', help: SERVICE, default: 'Frame Styling Session', maxLength: 80 },
      ],
    },
    {
      id: 'test',
      label: 'The last test',
      description: 'How an exam ends, with two photographs.',
      fields: [
        { type: 'text', id: 'test.title', label: 'Heading', default: 'The last test is outside', maxLength: 40, required: true },
        {
          type: 'longText',
          id: 'test.text',
          label: 'Text',
          default:
            'When we have your numbers, we drop them into a trial frame, open the front door and ask what the street sign says. If it takes you a second, we sit down and try again. Nothing is ordered until the street looks right to you.',
          maxLength: 360,
          rows: 5,
        },
        { type: 'image', id: 'test.door', label: 'Tall picture', default: { src: '/photos/doorway-700.webp', alt: 'Someone in a trial frame, seen from behind, looking out of the open shop door at the wet street', width: 700, height: 875 }, aspectRatio: 0.8 },
        { type: 'longText', id: 'test.caseText', label: 'Line beside the second picture', default: 'The trial case: loose lenses for the pair nobody has made yet.', maxLength: 120, rows: 2 },
        { type: 'image', id: 'test.case', label: 'Second picture', default: { src: '/photos/case-700.webp', alt: 'An open case of round trial lenses with red and black rims, three of them lying in the sun on an oak desk', width: 700, height: 525 }, aspectRatio: 1.33 },
      ],
    },
    {
      id: 'bring',
      label: 'Bring and take home',
      description: 'Two short lists, printed inside the lenses of a pair of glasses. Four lines each at most.',
      fields: [
        { type: 'text', id: 'bring.title', label: 'Left lens: heading', default: 'Bring', maxLength: 16, required: true },
        {
          type: 'list',
          id: 'bring.items',
          label: 'Left lens',
          itemLabel: 'Line',
          maxItems: 4,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 44, required: true }],
          default: [{ text: 'The glasses you wear now' }, { text: 'The old pair you liked better' }, { text: 'The box your contacts came in' }, { text: 'Sunglasses for the way home' }],
        },
        { type: 'text', id: 'bring.homeTitle', label: 'Right lens: heading', default: 'Take home', maxLength: 16, required: true },
        {
          type: 'list',
          id: 'bring.home',
          label: 'Right lens',
          itemLabel: 'Line',
          maxItems: 4,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 44, required: true }],
          default: [{ text: 'Your prescription, on paper' }, { text: 'The right to use it anywhere' }, { text: 'What we saw, in plain words' }, { text: 'The name of that green pair' }],
        },
        { type: 'image', id: 'bring.photo', label: 'Glasses', help: 'One pair, exactly from the front, on a pure white background, as wide as the picture.', default: { src: '/photos/tortoise-1400.webp', alt: '', width: 1400, height: 660 }, aspectRatio: 2.12 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', default: 'The small print, set large', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 80, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 300, rows: 3 },
          ],
          default: [
            { question: 'What if I give the wrong answer?', answer: 'You can’t. “They look the same” is an answer too, and a useful one.' },
            { question: 'Do I have to buy glasses from you?', answer: 'No. The prescription is yours. Take it anywhere.' },
            { question: 'Is my insurance any good here?', answer: 'Call us with the name of your plan before you book, and we will tell you what it covers.' },
            { question: 'Can two of us come?', answer: 'Yes, but one visit is one pair of eyes. Book two times in a row.' },
            { question: 'Can I drive afterwards?', answer: 'If we use drops to widen your pupils, no. Everything will be bright and blurry for a while, so plan another way home.' },
          ],
        },
        { type: 'longText', id: 'questions.urgent', label: 'What can’t wait', help: 'Have this checked for your area.', default: 'Sudden pain, flashes, or losing part of your sight can’t wait for a time slot. Call a doctor or the emergency services now.', maxLength: 240, rows: 3 },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: 'Set like the chart, white on black. Two to four words look best.', default: 'Book a visit', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Lights down, chart on, one person at a time.', maxLength: 160, rows: 2 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', default: 'Look for the black shopfront', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'The door is to the right of the window. If it is locked, we are in the exam room with the lights down. Ring the bell.', maxLength: 240, rows: 3 },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Shopfront',
          default: { src: '/photos/dusk-1200.webp', alt: 'The shop at dusk from across the wet street: a black wooden front, one big lit window with rows of glasses, a red bicycle against a tree', width: 1200, height: 675 },
          aspectRatio: 1.78,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'This is the bottom line. If you read it without squinting, well done.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Lark & Lens Optometry · Eye Exams and Glasses, Portland', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'Eye exams, contact lens fittings and a wall of good frames on NW 23rd Avenue, Portland. See what each visit costs and book a time online.', maxLength: 170, required: true },
      ],
    },
  ],
});
