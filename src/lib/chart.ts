/**
 * Sets any headline as an eye chart: the first word alone and very large, then lines that get longer as they get
 * smaller. The widths below are Chivo Black's own (capitals, in em), so a line can be sized to the chart before
 * the page is drawn: nothing jumps, and an owner's new headline always fits.
 */
const WIDTH: Readonly<Record<string, number>> = {
  A: 0.71, B: 0.66, C: 0.68, D: 0.7, E: 0.6, F: 0.56, G: 0.7, H: 0.7, I: 0.45, J: 0.55, K: 0.69, L: 0.54, M: 1,
  N: 0.7, O: 0.72, P: 0.65, Q: 0.72, R: 0.68, S: 0.65, T: 0.59, U: 0.69, V: 0.66, W: 1.02, X: 0.68, Y: 0.65, Z: 0.61,
  ' ': 0.19, ',': 0.29, '.': 0.29, '’': 0.27, "'": 0.23, '&': 0.73, '-': 0.35, '?': 0.58, '!': 0.31, ':': 0.31,
};

/** The width of a text in capitals, in em. */
export const widthOf = (text: string): number =>
  [...text.toUpperCase()].reduce((sum, c) => sum + (WIDTH[c] ?? WIDTH[c.normalize('NFKD')[0]] ?? 0.66), 0);

export interface ChartLine {
  text: string;
  em: number;
}

/** How much longer each line should be than the one above it. */
const GROW = [1, 1.22, 1.6, 2];

export function chartLines(title: string): ChartLine[] {
  const words = title.replace(/\*/g, '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return words.map((text) => ({ text, em: widthOf(text) }));
  const [first, ...rest] = words;
  const line = (list: string[]): ChartLine => ({ text: list.join(' '), em: widthOf(list.join(' ')) });
  const total = widthOf(rest.join(' '));
  const count = Math.min(rest.length, total < 8 ? 1 : total < 15 ? 2 : total < 32 ? 3 : 4);
  const share = GROW.slice(0, count);
  const unit = total / share.reduce((a, b) => a + b, 0);

  // Every way to break the rest into `count` lines; keep the one nearest to the chart's shape.
  let best: { cost: number; lines: ChartLine[] } = { cost: Infinity, lines: [line(rest)] };
  const place = (from: number, lines: ChartLine[], cost: number) => {
    const i = lines.length;
    if (i === count - 1) {
      const last = line(rest.slice(from));
      const all = cost + (last.em - unit * share[i]) ** 2;
      if (all < best.cost) best = { cost: all, lines: [...lines, last] };
      return;
    }
    for (let to = from + 1; to <= rest.length - (count - 1 - i); to++) {
      const next = line(rest.slice(from, to));
      place(to, [...lines, next], cost + (next.em - unit * share[i]) ** 2);
    }
  };
  place(0, [], 0);
  return [line([first]), ...best.lines];
}
