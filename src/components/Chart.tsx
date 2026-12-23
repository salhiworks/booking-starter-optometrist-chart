import type { CSSProperties, ReactNode } from 'react';
import type { ChartLine } from '../lib/chart';

const FEET = ['20/200', '20/100', '20/70', '20/50', '20/40', '20/30', '20/25', '20/20'];

/**
 * An eye chart: the headline's lines, each with the chart's own marks at its ends (what the line is called and
 * its number), the red and green bars, then the small lines below. `as` is the heading's tag; the copy seen
 * through the lens is drawn with plain spans.
 */
export function Chart({ lines, as: Tag = 'div', id, children }: { lines: readonly ChartLine[]; as?: 'h1' | 'h2' | 'div'; id?: string; children?: ReactNode }) {
  return (
    <div className="chart">
      <Tag className="chart__title" id={id}>
        {lines.map((line, i) => (
          <span className="chart__line" key={i} style={{ '--em': line.em } as CSSProperties} data-feet={FEET[i]} data-n={i + 1}>
            <span data-stop="">{line.text}</span>
            {i < lines.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
      <div className="duochrome" aria-hidden="true" />
      {children}
    </div>
  );
}
