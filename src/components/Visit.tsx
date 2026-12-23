import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';
import { Emphasis } from './Emphasis';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** The shop at dusk with the owner's name on its fascia, then where it is and when it is open. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  const own = photo?.src === '/photos/dusk-1200.webp';
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {photo && (
        <div className="visit__front">
          <Photo image={photo} sizes="100vw" small={{ key: '/photos/dusk-tall-800.webp', media: '(max-width: 700px)', sizes: '100vw' }} />
          {own && (
            <span className="visit__sign" aria-hidden="true">
              {values['brand.wordmark']}
            </span>
          )}
        </div>
      )}
      <div className="visit__facts">
        <div className="visit__find">
          <h2 id="visit-title"><Emphasis text={values['visit.title']} /></h2>
          {values['visit.note'] && <p>{values['visit.note']}</p>}
        </div>
        <Contact business={business} />
        <div className="visit__hours">
          <OpenStatus opening={opening} />
          <Hours business={business} opening={opening} onRetry={onRetry} />
        </div>
      </div>
    </section>
  );
}
