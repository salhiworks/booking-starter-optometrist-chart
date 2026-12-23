import { useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';

type Pick = 1 | 2;
const PHOTO = PHOTO_VARIANTS['/photos/phoropter-900.webp'];

/**
 * "Better with one, or two?" The question every eye exam is made of, asked through the machine that asks it.
 * Two answers at a time, three questions at most. The answers choose a service and go nowhere else.
 */
export function Which({ values, services, business, onBook }: { values: SiteValues; services: Resource<Service[]>; business: Business | null; onBook: StartBooking }) {
  const [path, setPath] = useState<Pick[]>([]);
  const [look, setLook] = useState<Pick | null>(null);
  const list = services.status === 'ready' ? services.data : [];
  const key = path.join('');

  const ASK: Record<string, { q: string; a: string; b: string }> = {
    '': { q: values['choose.q1'], a: values['choose.q1a'], b: values['choose.q1b'] },
    '1': { q: values['choose.q2'], a: values['choose.q2a'], b: values['choose.q2b'] },
    '11': { q: values['choose.q3'], a: values['choose.q3a'], b: values['choose.q3b'] },
    '2': { q: values['choose.q4'], a: values['choose.q4a'], b: values['choose.q4b'] },
  };
  const END: Record<string, string> = {
    '12': values['choose.q2bService'],
    '111': values['choose.q3aService'],
    '112': values['choose.q3bService'],
    '21': values['choose.q4aService'],
    '22': values['choose.q4bService'],
  };
  const ask = ASK[key];
  const service = ask ? null : serviceFor(list, END[key] ?? '');
  const lit = ask ? look : path[path.length - 1];
  const answer = (pick: Pick) => {
    setPath([...path, pick]);
    setLook(null);
  };
  const choice = (pick: Pick, text: string) => (
    <button
      type="button"
      className={`phoro__answer phoro__answer--${pick}`}
      onClick={() => answer(pick)}
      onPointerEnter={(e) => e.pointerType !== 'touch' && setLook(pick)}
      onPointerLeave={() => setLook(null)}
      onFocus={() => setLook(pick)}
      onBlur={() => setLook(null)}
    >
      <span className="sr-only">{pick === 1 ? 'One: ' : 'Two: '}</span>
      {text}
    </button>
  );

  return (
    <section id="which" className="phoro" aria-labelledby="which-title">
      <h2 id="which-title" className="phoro__title">
        <Emphasis text={values['choose.title']} />
      </h2>
      <div className="phoro__machine" data-lit={lit ?? undefined} aria-hidden="true">
        <div className="phoro__plate">
        <picture>
          <source type="image/avif" srcSet={PHOTO?.avif} sizes="(max-width: 700px) 900px, max(100vw, 1200px)" />
          <source type="image/webp" srcSet={PHOTO?.webp} sizes="(max-width: 700px) 900px, max(100vw, 1200px)" />
          <img src="/photos/phoropter-900.webp" alt="" width={900} height={600} loading="lazy" decoding="async" />
        </picture>
        <span className="phoro__eye phoro__eye--1" data-n="1" />
        <span className="phoro__eye phoro__eye--2" data-n="2" />
        </div>
      </div>
      <div className="phoro__talk">
        <p className="phoro__question" aria-live="polite">
          {ask ? ask.q : service ? 'Then you want this one.' : 'That one is best settled by phone.'}
        </p>
        {ask && (
          <div className="phoro__answers" key={key}>
            {choice(1, ask.a)}
            {choice(2, ask.b)}
          </div>
        )}
        {!ask && (
          <div className="phoro__result">
            {service ? (
              <>
                <p className="phoro__service">{service.name}</p>
                <p className="phoro__terms">
                  <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, business?.locale ?? 'en-US')}
                </p>
                <a className="btn" href="#book" onClick={bookLink(onBook, service.id)}>
                  Book this visit
                </a>
              </>
            ) : (
              <a className="btn" href="#visit">
                Phone and hours
              </a>
            )}
          </div>
        )}
        {path.length > 0 && (
          <button type="button" className="phoro__back" onClick={() => setPath(path.slice(0, -1))}>
            Go back one
          </button>
        )}
        {path.length === 0 && values['choose.intro'] && <p className="phoro__intro">{values['choose.intro']}</p>}
      </div>
    </section>
  );
}
