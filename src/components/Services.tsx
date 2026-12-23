import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import { widthOf } from '../lib/chart';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel, splitDescription } from '../lib/services';
import { Notice } from './Notice';
import { Emphasis } from './Emphasis';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** A line is never larger than its longest word (and the price beside it) allows, so no word is ever broken. */
const longest = (name: string) => Math.max(...name.split(/\s+/).map(widthOf));
const wide = (s: Service, locale: string) => longest(s.name) + widthOf(priceLabel(s, locale)) + 0.3;

/** Every service on its own line, each line a size smaller than the one above: a chart that is also a price list. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? ordered(services.data) : [];
  return (
    <section id="exams" className="exams" aria-labelledby="exams-title">
      <h2 id="exams-title" className="exams__title">
        <Emphasis text={values['services.title']} />
      </h2>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load this list just now.</p>
        </Notice>
      )}
      {list.length > 0 && (
        <ol className="lines" role="list" style={{ '--first': wide(list[0], locale), '--word-1': longest(list[0].name) } as CSSProperties}>
          {list.map((s, i) => {
            const price = priceLabel(s, locale);
            const about = splitDescription(s.description);
            return (
              <li className="line" key={s.id} style={{ '--em': wide(s, locale), '--word': longest(s.name) } as CSSProperties}>
                <span className="line__n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="line__name">{s.name}</h3>
                <p className="line__price">{price}</p>
                <div className="line__about">
                  {about.lead && <p>{about.lead}</p>}
                  {about.goodFor && <p className="line__for">Good for {about.goodFor[0].toLowerCase() + about.goodFor.slice(1)}.</p>}
                </div>
                <p className="line__do">
                  <span className="line__time">
                    <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                    <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                  </span>
                  <a className="line-link" href="#book" onClick={bookLink(onBook, s.id)}>
                    Book<span className="sr-only"> {s.name}</span>
                  </a>
                </p>
              </li>
            );
          })}
        </ol>
      )}
      {values['services.note'] && <p className="exams__note">{values['services.note']}</p>}
    </section>
  );
}
