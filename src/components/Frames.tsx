import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Photo } from './Photo';
import { Emphasis } from './Emphasis';

/** The wall of frames, edge to edge: one pair on the top rail, seven on the lowest. */
export function Frames({ values, services, business, onBook }: { values: SiteValues; services: Resource<Service[]>; business: Business | null; onBook: StartBooking }) {
  const photo = values['frames.photo'];
  const service = services.status === 'ready' ? serviceFor(services.data, values['frames.service']) : null;
  return (
    <section id="frames" className="wall" aria-labelledby="frames-title">
      {photo && <Photo className="wall__photo" image={photo} sizes="max(100vw, 150vh)" small={{ key: '/photos/frames-tall-800.webp', media: '(max-width: 700px)', sizes: '100vw' }} />}
      <h2 id="frames-title" className="wall__title">
        <Emphasis text={values['frames.title']} />
      </h2>
      <div className="wall__side">
        {values['frames.text'] && <p>{values['frames.text']}</p>}
        {service && (
          <p className="wall__book">
            <a className="line-link" href="#book" onClick={bookLink(onBook, service.id)}>
              Book a {service.name.toLowerCase()}
            </a>
            <span className="wall__terms">
              <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
              <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, business?.locale ?? 'en-US').toLowerCase()}
            </span>
          </p>
        )}
      </div>
    </section>
  );
}
