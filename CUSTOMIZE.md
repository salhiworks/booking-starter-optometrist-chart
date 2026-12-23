# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this optometry & eyewear website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Los_Angeles>
Spelling and currency: <e.g. en-US, USD>
Your street, as it is written on the sign: <e.g. NW 23rd Avenue>
What can be seen from your door that people struggle to read: <e.g. the street sign, the bus number, the menu across the road>
What an exam costs and what costs extra: <e.g. $145, drops and lenses extra>
Your licence line and the optometrist's name: <as your state asks for them>
The insurance plans you accept, if any: <e.g. call us with the name of your plan>
What to bring to an exam: <e.g. the glasses you wear now, the box your contacts came in>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, bottom line
   - Frames: heading, text, service to book here
   - Exams and prices: heading, about the prices
   - One or two?: heading, text, first question, answer one, answer two, after “one”, answer one, answer two, answer two books, after “one” again, answer one, answer one books, answer two, answer two books, after “two”, answer one, answer one books, answer two, answer two books
   - The last test: heading, text, line beside the second picture
   - Bring and take home: left lens: heading, left lens, right lens: heading, right lens
   - Questions: heading, questions, what can’t wait
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page names no doctor and claims no licence, training, association, award or years of practice. Add your licence line and the optometrist's name and credentials in your own words, as your state asks for them.
- No insurance plan is named. The answer about insurance asks people to call. Name your plans only if you accept them.
- The first screen says that it is not an eye test. Keep that line.
- The line about sudden pain, flashes and loss of sight is general. Have it checked and add your own emergency advice.
- The form asks people to leave health details out.
- Prices are for the visit. Glasses, contact lenses and drops are said to cost extra, and nothing suggests paying online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Exams are shown in the order of the dashboard, the first one largest. Prices of 0 are shown as Free. A line starting with “Good for:” in the description is shown in grey under it. The wall and the chooser look for a service by the name written in the Website tab.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Words between *asterisks* turn from the blackest weight to the lightest. The first screen and Book are charts and leave the asterisks out.
- The street sign in the first-screen photograph says NW 23RD AVE. For another address replace the picture with a street of your own: one sharp photograph, with a sign or another small thing to read at the upper right. The site blurs it by itself.
- The exam names step down in the order of your dashboard. Put the visit most people need first.
- The answers in “Better with one, or two?” name services. When you rename a service, write the new name there too (Website → One or two?).
- The name on the shop front is your own name, printed on the photograph. It appears only while the site's own dusk photograph is used.
- Have the urgent line under the questions checked by the optometrist.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
