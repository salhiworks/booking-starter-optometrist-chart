import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { WORDS } from '../content/words';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import { chartLines } from '../lib/chart';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { BookingFallback } from './booking/BookingFallback';
import { Chart } from './Chart';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * Lights down: the same chart, white on black. Every Book button lands here while online booking is off, so the
 * id, #book-title and <BookingFallback> stay.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      <Chart lines={chartLines(values['book.title'])} as="h2" id="book-title">
        {ready ? (
          <>
            <p className="chart__five">
              {values['book.intro'] && <span className="chart__intro">{values['book.intro']}</span>}
              <a className="btn" href="#book" onClick={bookLink(onBook)}>
                {WORDS.steps.service.title}
              </a>
            </p>
            {last && <p className="chart__six">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </Chart>
    </section>
  );
}
