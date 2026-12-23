# Design: Chart

Lark & Lens, a fictional optometry practice and frame shop on NW 23rd Avenue in Portland, Oregon. One optometrist, one exam room.

## The idea

The page is an eye chart. Its first screen is one: a headline in lines that get smaller, the red and green test bars under the fourth line, small print at the bottom. Behind it is a street the way a tired eye sees it, a pale blur with a green smear where the street sign should be. A round trial lens lies on the smear, and inside it the street is sharp and the sign can be read. The visitor can pick the lens up and look at the rest.

Everything after that is a chart again. The frames hang one, two, three, five, seven. The names of the exams step down in size. The questions are the small print, set large. The footer is the bottom line, and says so.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Paper | `#ffffff` | The page |
| Ink | `#0b0b0b` | The chart, headings, and the two dark rooms: the chooser and Book |
| Test red | `#e0202b` (`--red`) | The left test bar, one answer of the chooser, the closed mark. Nothing else |
| Test green | `#00834f` (`--green`) | The right test bar, the other answer, the open mark |
| Accent | `#00834f` (`--accent`, the owner's colour) | Buttons and the underline of links. White text on it: 4.8:1 |
| Pale | `#f1f3f2` | Behind the questions and the booking summary |

The test bars never follow the owner's colour. They belong to the chart.

## Type

- **Chivo 900**, capitals: the chart, service names, Book. In sentence case: every other heading. Tight lines (0.76 in the chart, 0.92 in headings).
- **Chivo 300**: prices and the answers, at the size of a headline.
- **Chivo 450**: reading, 17 to 20 px.
- **Chivo Mono**: minutes and the marks at the side of the chart, 14 px, nowhere else.

A chart line is as large as its place allows or as wide as the chart, whichever is smaller. `src/lib/chart.ts` breaks any headline into lines that grow longer and measures them from the font's own widths, so an owner's headline of 7 to 80 characters always makes a chart.

## Composition

1. **First screen**: the chart in the middle, the lens on the sign at the right. Upright screens have their own photograph with the sign low, so the lens rests under the chart and Book lies along the foot.
2. **The wall**: one photograph from edge to edge, eighteen pairs in five rows. The title stands in the empty plaster.
3. **Exams and prices**: names from large to small, prices in the lightest weight. Pointing at a line puts the others out of focus.
4. **Better with one, or two?**: the instrument itself, on black. Two windows, two answers, three questions at most, then the exam to book.
5. **The last test is outside**: a tall photograph and a wide one that share a corner, the words in the space they leave.
6. **Bring, take home**: two lists printed inside one pair of glasses as wide as the page. On phones the pair hangs upright.
7. **Questions**: one paragraph of very large type, question in black weight, answer in light.
8. **Book**: lights down. The same chart, two lines.
9. **Visit**: the shop at dusk with the owner's own name on its front, then the address and hours.

## The signature, exactly

- `src/lib/trialLens.ts` writes only `transform`. Inside the lens the first screen is drawn a second time, sharp, up to 14 % larger, and pushed back by as much as the lens has moved. What is seen through it always lies where it belongs, letters too.
- Mouse: it follows with a little weight and turns a few degrees with speed. Over a link or a button it goes home to the sign, so it never covers one.
- Finger: take it by the red handle, or tap where it should go. A swipe anywhere, on the glass too, scrolls the page.
- Keyboard: it is a slider. Arrow keys read the chart line by line and it says which line it is on.
- Untouched, it reads one line by itself after four seconds and goes back. Once. Not after a scroll, not with reduced motion.
- A screen reader gets one `h1`. The copy in the lens is hidden from it.

## Motion

The lens; the line that is pointed at; the chosen window of the instrument coming into focus. Nothing enters on scroll. With reduced motion everything is in its place at once and the lens jumps from place to place.

## Photographs

Overcast or low Portland light, wet streets, steel, oak, tortoiseshell. The two street pictures are lettered with the avenue's name and exist twice, sharp and out of focus. People are seen from behind.

## What not to do

- No third use of red. No green that is not the accent, the test bar or a sign.
- No pictures of charts, eyes or letters: the page is the chart.
- No rounded corners except the lens. No cards, no shadows except the lens's own.
- Do not give the exams one size. The order in the dashboard decides which name is largest.
- Do not add a promise about results, or a claim about training, licences or insurance.

## Review rounds

1. **First build.** The blurred street did not fill the screen; the lens covered Book on phones; COMPREHENSIVE broke inside the word; three headings were grey and timid; the questions sat in a narrow column. The street was fixed to the stage, phones got Book along the foot, service names are now measured by their longest word, headings are black, questions run the full width.
2. **Signature and widths.** The lens touched the menu on wide, low screens; the & stood alone at a line end; "Free" was not in line with the prices; the glasses on phones had streaks of shadow; the header wrapped at 360. The lens is now limited by the height, names are balanced, prices are right-aligned, the header has a small size.
3. **The Live Demo bar, tablets and the booking window.** The first screen now ends above the bar. The note on the wall ran over the frames on tablets and moved below them. Hours wrapped in the middle of a time. The booking window's heading slid under its bar. The phone menu became a chart with the test bars in it. The phone picture of the glasses was cut again without its shadow.
4. **Short screens and long words.** At 1280 × 720 the test bars collapsed and the sign was cut: the chart is now sized from the free height, and the lens measures itself again when it changes. On 360 × 640 the lens lay on the introduction. A 52-character headline and a 54-character service name were tried at 1440 and 390 and hold.
