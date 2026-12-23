/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#frames', label: 'Frames' },
  { href: '#exams', label: 'Exams and prices' },
  { href: '#which', label: 'One or two?' },
  { href: '#test', label: 'The last test' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Find us' },
];
